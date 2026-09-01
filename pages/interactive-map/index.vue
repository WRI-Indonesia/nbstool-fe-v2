<script lang="ts">
import OlMap from "ol/Map";
import { fromLonLat } from "ol/proj";
import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import BaseLayer from "ol/layer/Base";
import {
  Draw,
  defaults as defaultInteractions,
  MouseWheelZoom,
  DoubleClickZoom,
  KeyboardZoom,
} from "ol/interaction";
import { Geometry } from "ol/geom";
import Polygon from "ol/geom/Polygon";
import { getArea } from "ol/sphere";
import Geolocation from "ol/Geolocation";
import Popper from "vue3-popper";
import { ScaleLine } from "ol/control";
import { View } from "ol";
import { XYZ, OSM } from "ol/source.js";
import TileLayer from "ol/layer/Tile";
import { Group } from "ol/layer";
import Shepherd from "shepherd.js";
import { offset, shift } from "@floating-ui/dom";

import {
  benefitProvider,
  climateProvider,
  currentLayerProvider,
  drawInteractionProvider,
  idsLoadingProvider,
  isShowDataAnalyzerProvider,
  isShowLayerListProvider,
  layerListProvider,
  legendListProvider,
  mapProvider,
  natureProvider,
  peopleProvider,
  polygonProvider,
  reselectLocationProvider,
  siteInformationProvider,
  stageProvider,
  vectorLayerProvider,
  currentBasemapProvider,
  interventionTypeProvider,
  goBackProvider,
  historyProvider,
} from "~/components/map/provider";
import { BASEMAP_OSM_LAYER, BASEMAP_SATELLITE_LAYER } from "~/utils/const";
import type {
  LayerDto,
  LayerLegendDto,
  LayerTitle,
} from "~/components/map/sidebar/layer";
import CurrentConditionDetailModal from "~/components/map/current-condition-detail-modal/index.vue";
import BenefitDetailModal from "~/components/map/benefit-detail-modal/index.vue";
import GenerateTemplateModal from "~/components/map/generate-template-modal/index.vue";
import type { ClimateDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import type { PeopleDto } from "~/components/map/data-analyzer/3-current-condition/people";
import type { NatureDto } from "~/components/map/data-analyzer/3-current-condition/nature";
import type { SiteInformationDto } from "~/components/map/data-analyzer/3-current-condition/site-information";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";
import { CustomControl } from "~/components/map/custom-control/controls";
import { useAuthStore } from "~/store/auth";

const duration = 1500; // 1 second

export default defineNuxtComponent({
  components: {
    CurrentConditionDetailModal,
    Popper,
    BenefitDetailModal,
    GenerateTemplateModal,
    CustomControl,
  },
  setup() {
    definePageMeta({
      layout: "empty",
    });
    useHead({
      title: "NbS Tool: Interactive Map",
    });
    const config = useRuntimeConfig();

    const baseMapOSM = new TileLayer({
      source: new OSM({ crossOrigin: "anonymous" }),
      className: "basemap",
      properties: {
        name: BASEMAP_OSM_LAYER,
      },
    });
    const baseMapSatellite = new Group({
      layers: [
        new TileLayer({
          source: new XYZ({
            url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            attributions:
              "Esri, HERE, Garmin, © OpenStreetMap contributors, and the GIS User Community",
            crossOrigin: "anonymous",
          }),
          className: "basemap",
        }),
        new TileLayer({
          source: new XYZ({
            url: "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
            crossOrigin: "anonymous",
          }),
          className: "basemap",
        }),
      ],
      properties: {
        name: BASEMAP_SATELLITE_LAYER,
      },
      visible: false,
    });

    const tour = new Shepherd.Tour({
      useModalOverlay: true,
      defaultStepOptions: {
        classes: "shadow-md onboarding-tour-modal",
        scrollTo: true,
        floatingUIOptions: {
          middleware: [offset(10), shift({ padding: 10 })],
        },
        arrow: false,
        modalOverlayOpeningRadius: 8,
        canClickTarget: false,
      },
    });

    const authStore = useAuthStore();

    authStore.getData();

    return {
      apiUrl: config.public.apiUrl,
      BASEMAP_OSM_LAYER,
      BASEMAP_SATELLITE_LAYER,
      baseMapOSM,
      baseMapSatellite,
      tour,
    };
  },
  data() {
    const source = new VectorSource({ wrapX: false });
    const vectorLayer = new VectorLayer({ source });

    return {
      map: null as OlMap | null,
      stage: 1 as number, // stage for data analyzer
      history: 1 as number, // history for data analyzer
      vectorLayer: vectorLayer as VectorLayer<VectorSource<Geometry>>,
      drawInteraction: null as Draw | null,
      polygon: null as Polygon | null,
      currentBasemap: BASEMAP_OSM_LAYER as string,
      currentLayer: null as LayerDto | null,
      layerList: new Map<LayerTitle, LayerDto>(),
      legendList: [] as LayerLegendDto[],
      idsLoading: [] as number[],
      isShowLayerList: false,
      climate: null as ClimateDto | null,
      people: null as PeopleDto | null,
      nature: null as NatureDto | null,
      siteInformation: null as SiteInformationDto | null,
      benefit: null as BenefitDto | null,
      isShowDataAnalyzer: true as boolean,
      timeout: null as null | number | NodeJS.Timeout,
      cancelOnStep: undefined as undefined | number,
      interventionTypeArr: [] as (
        | "Avoided Deforestation"
        | "Ecosystem Restoration"
      )[],
    };
  },
  provide() {
    return {
      [mapProvider as symbol]: computed(() => {
        const map = this.$data.map;
        return { get: () => map };
      }),
      [stageProvider as symbol]: computed(() => {
        const stage = this.$data.stage;
        return {
          get: () => stage,
          set: (stage: number) => (this.$data.stage = stage),
        };
      }),
      [historyProvider as symbol]: computed(() => {
        const history = this.$data.history;
        return {
          get: () => history,
          set: (history: number) => (this.$data.history = history),
        };
      }),
      [vectorLayerProvider as symbol]: computed(() => {
        const vectorLayer = this.$data.vectorLayer;
        return {
          get: () => vectorLayer,
          set: (vectorLayer: VectorLayer<VectorSource<Geometry>>) =>
            (this.$data.vectorLayer = vectorLayer),
        };
      }),
      [drawInteractionProvider as symbol]: computed(() => {
        const drawInteraction = this.$data.drawInteraction;
        return {
          get: () => drawInteraction,
          set: (interaction: Draw) =>
            (this.$data.drawInteraction = interaction),
        };
      }),
      [polygonProvider as symbol]: computed(() => {
        const polygon = this.$data.polygon;
        return {
          get: () => polygon,
          set: (polygon: Polygon) => (this.$data.polygon = polygon),
        };
      }),
      [layerListProvider as symbol]: computed(() => {
        const layerList = this.$data.layerList;
        return {
          get: () => layerList,
          set: (layerList: Map<LayerTitle, LayerDto>) => {
            this.$data.layerList = layerList;
          },
        };
      }),
      [legendListProvider as symbol]: computed(() => {
        const legendList = this.$data.legendList;
        return {
          get: () => legendList,
          set: (legendList: LayerLegendDto[]) => {
            this.$data.legendList = legendList;
          },
        };
      }),
      [currentLayerProvider as symbol]: computed(() => {
        const currentLayer = this.$data.currentLayer;
        return {
          get: () => currentLayer,
          set: (currentLayer: LayerDto | null) => {
            this.$data.currentLayer = currentLayer;
          },
        };
      }),
      [idsLoadingProvider as symbol]: computed(() => {
        const idsLoading = this.$data.idsLoading;
        return {
          get: () => idsLoading,
          set: (ids: number[]) => (this.$data.idsLoading = ids),
        };
      }),
      [isShowLayerListProvider as symbol]: computed(() => {
        const isShowLayerList = this.$data.isShowLayerList;
        return {
          get: () => isShowLayerList,
          set: (show: boolean) => (this.$data.isShowLayerList = show),
        };
      }),
      [reselectLocationProvider as symbol]: computed(() => {
        const { map, vectorLayer, drawInteraction } = this.$data;
        vectorLayer.getSource()?.clear();
        this.$data.polygon = null;
        if (drawInteraction && map) {
          map.removeInteraction(drawInteraction);
        }
        this.$data.stage = 1;
        this.$data.history = 1;
        this.$data.climate = null;
        this.$data.people = null;
        this.$data.siteInformation = null;
        this.$data.nature = null;
        this.$data.benefit = null;
      }),
      [goBackProvider as symbol]: computed(() => {
        // const { map, vectorLayer, drawInteraction } = this.$data;
        // vectorLayer.getSource()?.clear();
        // this.$data.polygon = null;
        // if (drawInteraction && map) {
        //   map.removeInteraction(drawInteraction);
        // }
        const thisStage = this.$data.stage;

        // console.log("stageee", thisStage);

        if (thisStage === 3) this.$data.stage = 1;
        else if (thisStage > 1) this.$data.stage = thisStage - 1;

        // console.log("stageee after", this.$data.stage);
        // this.$data.climate = null;
        // this.$data.people = null;
        // this.$data.siteInformation = null;
        // this.$data.nature = null;
        // this.$data.benefit = null;
      }),
      [climateProvider as symbol]: computed(() => {
        const climate = this.$data.climate;
        return {
          get: () => climate,
          set: (climate: ClimateDto) => (this.$data.climate = climate),
        };
      }),
      [peopleProvider as symbol]: computed(() => {
        const people = this.$data.people;
        return {
          get: () => people,
          set: (people: PeopleDto) => (this.$data.people = people),
        };
      }),
      [natureProvider as symbol]: computed(() => {
        const nature = this.$data.nature;
        return {
          get: () => nature,
          set: (nature: NatureDto) => (this.$data.nature = nature),
        };
      }),
      [siteInformationProvider as symbol]: computed(() => {
        const siteInformation = this.$data.siteInformation;
        return {
          get: () => siteInformation,
          set: (siteInformation: SiteInformationDto) =>
            (this.$data.siteInformation = siteInformation),
        };
      }),
      [benefitProvider as symbol]: computed(() => {
        const benefit = this.$data.benefit;
        return {
          get: () => benefit,
          set: (benefit: BenefitDto) => (this.$data.benefit = benefit),
        };
      }),
      [isShowDataAnalyzerProvider as symbol]: computed(() => {
        const isShowDataAnalyzer = this.$data.isShowDataAnalyzer;
        return {
          get: () => isShowDataAnalyzer,
          set: (show: boolean) => (this.$data.isShowDataAnalyzer = show),
        };
      }),
      [currentBasemapProvider as symbol]: computed(() => {
        const currentBasemap = this.$data.currentBasemap;
        return {
          get: () => currentBasemap,
          set: (basemap: string) => (this.$data.currentBasemap = basemap),
        };
      }),
      [interventionTypeProvider as symbol]: computed(() => {
        const interventionTypeArr = this.$data.interventionTypeArr;
        return {
          get: () => interventionTypeArr,
          set: (arr: ("Avoided Deforestation" | "Ecosystem Restoration")[]) =>
            (this.$data.interventionTypeArr = arr),
        };
      }),
    };
  },
  methods: {
    changePol(val: Polygon | null) {
      this.$data.polygon = val;
    },
    zoomToCurrentLocation() {
      const geolocation = new Geolocation({
        trackingOptions: {
          enableHighAccuracy: true,
        },
      });
      geolocation.on("change:position", () => {
        const coordinates = geolocation.getPosition();
        if (coordinates) {
          const view = this.$data.map?.getView();
          view?.animate({
            center: fromLonLat(coordinates),
            zoom: 10, // Adjust the zoom level as desired
            duration: 1000, // Animation duration in milliseconds
          });
          geolocation.setTracking(false);
        }
      });
      geolocation.setTracking(true);
    },
    handleChangeBaseMap(baseMap: string) {
      this.$data.currentBasemap = baseMap;
      if (baseMap === BASEMAP_OSM_LAYER) {
        this.baseMapSatellite.setVisible(false);
        this.baseMapOSM.setVisible(true);
      } else {
        this.baseMapSatellite.setVisible(true);
        this.baseMapOSM.setVisible(false);
      }
    },
    throttle(fn: Function, delay: number) {
      if (!this.$data.timeout) {
        fn();

        this.$data.timeout = setTimeout(() => {
          this.$data.timeout = null;
        }, delay);
      }
    },
    handleZoomIn() {
      // this.$data.map?.getView().setRotation(180);

      this.throttle(() => {
        this.$data.map?.getView().animate({
          zoom: (this.$data.map.getView().getZoom() || 0) + 1,
          duration: duration / 2,
        });
      }, duration / 2);
    },
    handleZoomOut() {
      // this.$data.map?.getView().setRotation(180);

      this.throttle(() => {
        this.$data.map?.getView().animate({
          zoom: (this.$data.map.getView().getZoom() || 0) - 1,
          duration: duration / 2,
        });
      }, duration / 2);
    },
    handleOnboard() {
      if (this.tour.isActive()) return;

      this.$data.cancelOnStep = undefined;
      this.tour.start();
    },
    handleEndOnboard(stepNumber?: number) {
      if (stepNumber) this.$data.cancelOnStep = stepNumber;
      this.tour.show(5);
    },
    createModalElement(title: string, description: string, order: number) {
      const contentContainer = document.createElement("div");
      contentContainer.className = "d-flex flex-row gap-1 align-items-start";

      const iconContainer = document.createElement("div");
      iconContainer.className = "col-1 d-flex flex-column align-items-center";

      const infoIcon = document.createElement("img");
      infoIcon.className = "circle-warning-image rounded-3";
      infoIcon.src =
        "http://localhost:3000/_nuxt/assets/icons/map/circle-warning.svg";

      iconContainer.appendChild(infoIcon);
      contentContainer.appendChild(iconContainer);

      const textContainer = document.createElement("div");
      textContainer.className = "d-flex flex-column gap-2";

      const firstContainer = document.createElement("div");
      firstContainer.className =
        "d-flex flex-row justify-content-between ff-inter";

      const stepCounterText = document.createElement("span");
      stepCounterText.className = "fs-9 fw-bold text-light-base-main";
      stepCounterText.innerText = `${order + 1} of 5`;

      const onboardingText = document.createElement("span");
      onboardingText.className = "fw-medium";
      onboardingText.innerText = " Onboarding Tour";

      stepCounterText.appendChild(onboardingText);

      const closeIcon = document.createElement("img");
      closeIcon.className =
        "onboarding-close-image darken-hover-light pointer bg-white rounded-circle p-1";
      closeIcon.src = "http://localhost:3000/_nuxt/assets/icons/map/close.svg";

      closeIcon.addEventListener(
        "click",
        () => {
          this.handleEndOnboard(order);
        },
        false,
      );

      firstContainer.appendChild(stepCounterText);
      firstContainer.appendChild(closeIcon);

      textContainer.appendChild(firstContainer);

      const secondText = document.createElement("span");
      secondText.className = "fs-6 fw-medium text-text-light-base-main";
      secondText.innerText = title;

      textContainer.appendChild(secondText);

      const thirdText = document.createElement("span");
      thirdText.className = "fs-8 fw-regular text-text-light-base-second";
      thirdText.innerText = description;

      textContainer.appendChild(thirdText);

      contentContainer.appendChild(textContainer);

      return contentContainer;
    },
    createConfirmCancelOnboardElement() {
      const contentContainer = document.createElement("div");
      contentContainer.className =
        "d-flex flex-column gap-3 align-items-center";

      const confirmImageContainer = document.createElement("div");
      confirmImageContainer.className =
        "confirm-onboard-image bg-primary-800 rounded-3 d-flex align-items-center justify-content-center";

      const onboardingButtonImg = document.createElement("img");
      onboardingButtonImg.className = "onboarding-icon-image ";
      onboardingButtonImg.src =
        "http://localhost:3000/_nuxt/assets/icons/map/question.svg";

      confirmImageContainer.appendChild(onboardingButtonImg);
      contentContainer.appendChild(confirmImageContainer);

      const secondText = document.createElement("span");
      secondText.className =
        "fs-6 fw-medium text-text-light-base-main text-center";
      secondText.innerText = "Close the onboarding tutorial?";

      contentContainer.appendChild(secondText);

      const thirdText = document.createElement("span");
      thirdText.className =
        "fs-8 fw-regular text-text-light-base-second text-center";
      thirdText.innerText =
        "You can always revisit this feature by clicking ‘?’ button on the right side of interactive map page";

      contentContainer.appendChild(thirdText);

      return contentContainer;
    },
  },
  computed: {
    measure(): number {
      const { polygon } = this.$data;
      if (!polygon) return 0;
      return Math.round((getArea(polygon) / 1000000) * 100);
    },
  },
  mounted() {
    const scaleControl = new ScaleLine({
      units: "metric",
      bar: true,
    });

    // Configuration for Map
    const map = new OlMap({
      target: "map-root",
      layers: [this.baseMapOSM, this.baseMapSatellite, this.$data.vectorLayer],
      view: new View({
        zoom: 5,
        center: fromLonLat([115, 6]),
        constrainResolution: false,
        maxZoom: 19,
        minZoom: 4,
      }),
      controls: [
        scaleControl,
        new CustomControl(
          {},
          this.zoomToCurrentLocation,
          this.handleZoomIn,
          this.handleZoomOut,
          this.handleOnboard,
        ),
      ],
      interactions: defaultInteractions().extend([
        new MouseWheelZoom({
          constrainResolution: true,
        }),
      ]),
    });

    map.addInteraction(
      new MouseWheelZoom({
        duration,
      }),
    );
    map.addInteraction(
      new DoubleClickZoom({
        duration,
      }),
    );
    map.addInteraction(
      new KeyboardZoom({
        duration,
      }),
    );

    this.$data.map = map;

    this.tour.addStep({
      id: "first-step",
      text: this.createModalElement(
        "Map Controller",
        "Navigate effortlessly with the Map Controller. Quickly search for locations, zoom in for detail, or zoom out for a broader view, ensuring you get the exact perspective you need for your Nature-based Solution projects.",
        0,
      ),
      attachTo: {
        element: ".custom-control-container",
        on: "left",
      },
      classes: "p-2 w-xs onboard-modal-row",
      buttons: [
        {
          text: "Next",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.next,
        },
      ],
    });

    this.tour.addStep({
      id: "second-step",
      text: this.createModalElement(
        "Layer Filter",
        "Explore diverse geographical data in our Data Layers. With categories like Site Information, Nature, People, and Climate, you can easily toggle layers on or off to visualize your project area's baseline conditions in Southeast Asia. It's a simple yet powerful tool for understanding the environmental and social landscape.",
        1,
      ),
      attachTo: {
        element: "#sidebar-layer",
        on: "right",
      },
      classes: "p-2 w-xs onboard-modal-row",
      modalOverlayOpeningRadius: 12,
      buttons: [
        {
          text: "Next",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.next,
        },
        {
          text: "Prev",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.back,
        },
      ],
    });

    this.tour.addStep({
      id: "third-step",
      text: this.createModalElement(
        "Legend Controller",
        "Customize your map view using the Legend Controller. Adjust layer opacity and reorder them to prioritize the information most relevant to your analysis. This feature enhances map readability, making your data exploration more efficient.",
        2,
      ),
      attachTo: {
        element: "#legend-container",
        on: "left",
      },
      classes: "p-2 w-xs onboard-modal-row",
      buttons: [
        {
          text: "Next",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.next,
        },
        {
          text: "Prev",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.back,
        },
      ],
    });

    this.tour.addStep({
      id: "fourth-step",
      text: this.createModalElement(
        "Data Analyzer",
        "Define and analyze your project area in the Data Analyzer. Draw your area on the map or upload shapefiles, select your Nature-based Solutions intervention types, and set parameters. Our tool will then analyze the potential benefits, providing you with valuable insights for your project in Southeast Asia.",
        3,
      ),
      attachTo: {
        element: "#data-analyzer-container",
        on: "right",
      },
      classes: "p-2 w-xs onboard-modal-row",
      buttons: [
        {
          text: "Next",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.next,
        },
        {
          text: "Prev",
          classes: "btn btn-green-primary rounded-pill px-5 fs-8 ff-inter",
          action: this.tour.back,
        },
      ],
    });

    this.tour.addStep({
      id: "fifth-step",
      text: this.createModalElement(
        "Project Management",
        "Organize and document your projects with our Project Management tool. Here, you can keep your projects neatly arranged and easily accessible. After analyzing your project area, generate templated documents directly from the results. Choose from options like a general report or a CCB template document. \n\n If you want to learn deeper about the feature, please visit walktrough page! ",
        4,
      ),
      attachTo: {
        element: "#project-management-sidebar-button",
        on: "right",
      },
      classes: "p-2 w-xs onboard-modal-column",
      buttons: [
        {
          text: "Finish",
          classes: "btn btn-green-primary rounded-pill fs-8 ff-inter",
          action: this.tour.complete,
        },
        // {
        //   text: "Go to Walkthrough Page",
        //   classes:
        //     "btn btn-outline-green-primary rounded-pill fs-8 ff-inter mt-2",
        //   disabled: true,
        //   // action: this.tour.next,
        // },
      ],
    });

    this.tour.addStep({
      id: "confirm-step",
      text: this.createConfirmCancelOnboardElement(),
      classes: "p-3 w-xxs onboard-modal-column confirm-step-modal",
      buttons: [
        {
          text: "Close",
          classes: "btn btn-green-primary rounded-pill fs-8 ff-inter",
          action: this.tour.complete,
        },
        {
          text: "Back to tutorial",
          classes:
            "btn btn-outline-green-primary rounded-pill fs-8 ff-inter mt-2",
          action: () => {
            this.tour.show(this.$data.cancelOnStep);
            this.$data.cancelOnStep = undefined;
          },
        },
      ],
    });
  },
  beforeUnmount() {
    this.tour.complete();
  },
  watch: {
    layerList(data: Map<LayerTitle, LayerDto>) {
      const { currentLayer } = this.$data;
      if (currentLayer) {
        const findCurrentLayer = data.get(currentLayer?.title);
        if (findCurrentLayer) this.$data.currentLayer = findCurrentLayer;
      }
    },
    legendList() {
      this.$data.map
        ?.getLayers()
        .getArray()
        .forEach((item: BaseLayer) => {
          const name = item.get("name");
          if (
            name &&
            name !== BASEMAP_OSM_LAYER &&
            name !== BASEMAP_SATELLITE_LAYER
          ) {
            const len = this.$data.legendList?.length;
            if (!len) return;
            this.$data.legendList?.forEach((legend, i) => {
              if (name === legend.name) {
                item.setZIndex(len - i + 1);
              }
            });
          }
        });
    },
  },
});
</script>

<template>
  <div>
    <!-- <CurrentConditionDetailModal /> -->
    <!-- <BenefitDetailModal /> -->
    <!-- <GenerateTemplateModal /> -->
    <MapExport />
    <div id="map-root" class="position-relative vh-100 vw-100 overflow-hidden">
      <LayoutHeader />
      <section style="width: 95px" class="position-absolute z-3 left-0 h-100">
        <MapSidebar />
      </section>
      <div
        style="top: 88px; transition: left 0.2s linear"
        class="position-absolute z-2"
        :style="{ left: isShowLayerList ? '115px' : '-235px' }"
      >
        <MapLayerList />
      </div>
      <div
        style="top: 88px; right: 12px; transition: left 0.2s linear"
        class="position-absolute z-2"
      >
        <MapCustomControlSearchBar />
      </div>
      <button
        style="
          top: 88px;
          height: 50px;
          width: 30px;
          transition: left 0.2s linear;
        "
        :style="{ left: isShowLayerList ? '415px' : '65px' }"
        class="position-absolute z-1 bg-white text-green-darker rounded-end-3 btn btn-white rounded-start-0 p-0"
        @click="() => (isShowLayerList = false)"
      >
        <NbsIconChevronLeft />
      </button>
      <div
        id="data-analyzer-container"
        style="top: 71px; left: 96px; transition: left 0.2s linear"
        class="position-absolute z-2 border-top"
      >
        <!-- :style="{ left: isShowLayerList ? '465px' : '115px' }" -->
        <MapDataAnalyzer />
      </div>
      <MapLegend
        style="bottom: 12px; right: 12px"
        class="position-absolute z-1 w-3xs"
        :map="map"
      />
      <section
        class="position-absolute bottom-0 start-50 translate-middle z-1 border border-1 rounded border-neutral-600"
      >
        <button
          class="btn btn-light btn-sm rounded-0 rounded-start"
          :disabled="$data.currentBasemap === BASEMAP_OSM_LAYER"
          @click="() => handleChangeBaseMap(BASEMAP_OSM_LAYER)"
        >
          {{ $t("interactiveMap.BM1") }}
        </button>
        <button
          class="btn btn-light btn-sm rounded-0 rounded-end"
          :disabled="$data.currentBasemap === BASEMAP_SATELLITE_LAYER"
          @click="() => handleChangeBaseMap(BASEMAP_SATELLITE_LAYER)"
        >
          {{ $t("interactiveMap.BM2") }}
        </button>
      </section>
    </div>
    <p
      v-if="$data.currentBasemap === BASEMAP_OSM_LAYER"
      class="attribution-line fs-8"
    >
      Powered by Esri
    </p>
    <!-- <iframe
      src="https://docs.google.com/gview?url=https://calibre-ebook.com/downloads/demos/demo.docx&embedded=true"
    >
    </iframe> -->
  </div>
</template>

<style lang="scss" scoped>
@import "style";
</style>
