<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import { OverviewMap } from "ol/control.js";
import TileLayer from "ol/layer/Tile";
import { ImageWMS, OSM } from "ol/source";
import { Feature, Map, View } from "ol";
import { fromLonLat } from "ol/proj";
import VectorLayer from "ol/layer/Vector";
import Polygon from "ol/geom/Polygon";
import ImageLayer from "ol/layer/Image";
import { getVectorContext } from "ol/render";
import { Fill, Stroke, Style } from "ol/style";
import { type EChartsType } from "echarts/core";
import VectorSource from "ol/source/Vector";
import { MultiPolygon } from "ol/geom";

import LandcoverSection from "./landcover-section.vue";
import LandcoverIcon from "./landcover-icon.vue";
import { initHistoricalDeforestation } from "./chartRenderer";
import { HISTORICAL_DEFORESTATION_CHART_OPTION } from "./chartConstant";
import { useAuthStore } from "~/store/auth";
import type {
  SiteInformationDto,
  SiteInformationResDto,
} from "~/components/map/data-analyzer/3-current-condition/site-information/index";

import {
  newPolygonProvider,
  polygonProvider,
  siteInformationProvider,
  type TPolygonProvider,
  type TSiteInformationProvider,
  type TVectorLayerProvider,
  vectorLayerProvider,
} from "~/components/map/provider";

const style = new Style({
  fill: new Fill({
    color: "rgba(255,255,255,0.4)",
  }),
});

export default defineNuxtComponent({
  components: {
    LandcoverSection,
    LandcoverIcon,
  },
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
    isVisible: { type: Boolean, default: true, required: false },
  },
  setup(props) {
    const { t } = useI18n();
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );
    const config = useRuntimeConfig();

    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);

    const injectedPolygon = props.isModal
      ? inject<TPolygonProvider>(polygonProvider)
      : inject<TPolygonProvider>(newPolygonProvider);

    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedSiteInformation,
      injectedVectorLayer,
      injectedPolygon,
      t,
      auth,
    };
  },
  data() {
    return {
      detailMap: null as Map | null,
      heatMap: null as Map | null,
      historicalDeforestationChart: null as EChartsType | null,
      imgLayer: null as ImageLayer<ImageWMS> | null,
      initiated: false,
      data: null as SiteInformationDto | null,
    };
  },
  methods: {
    renderLandCoverTitle(landCover: string): string {
      if (landCover === "Forest Land")
        return this.$t("dataAnalyzer.currentCondition.SI9");
      if (landCover === "Grassland")
        return this.$t("dataAnalyzer.currentCondition.SI10");
      if (landCover === "Cropland")
        return this.$t("dataAnalyzer.currentCondition.SI11");
      if (landCover === "Wetlands")
        return this.$t("dataAnalyzer.currentCondition.SI12");
      if (landCover === "Built-up")
        return this.$t("dataAnalyzer.currentCondition.SI13");
      if (landCover === "Other Land")
        return this.$t("dataAnalyzer.currentCondition.SI14");
      return "-";
    },
    renderDriverOfDeforestationTitle(driver: string): string {
      if (driver === "Wildfire")
        return this.$t("dataAnalyzer.currentConditionDetail.SI36");
      if (driver === "Illegal logging")
        return this.$t("dataAnalyzer.currentConditionDetail.SI37");
      if (driver === "Mining")
        return this.$t("dataAnalyzer.currentConditionDetail.SI38");
      if (driver === "Agriculture")
        return this.$t("dataAnalyzer.currentConditionDetail.SI39");
      if (driver === "Settlement & Infrastructure")
        return this.$t("dataAnalyzer.currentConditionDetail.SI40");
      if (driver === "Forestry (Logging)")
        return this.$t("dataAnalyzer.currentConditionDetail.SI41");
      if (driver === "Plantation")
        return this.$t("dataAnalyzer.currentConditionDetail.SI42");
      if (driver === "ULC Plantation")
        return this.$t("dataAnalyzer.currentConditionDetail.SI43");
      if (driver === "Other")
        return this.$t("dataAnalyzer.currentConditionDetail.SI49");
      return "-";
    },
    deforestationRiskType(riskType?: string) {
      if (riskType?.toLocaleLowerCase().includes("low"))
        return this.$t("dataAnalyzer.currentCondition.SI19");
      if (riskType?.toLocaleLowerCase().includes("med"))
        return this.$t("dataAnalyzer.currentCondition.SI20");
      if (riskType?.toLocaleLowerCase().includes("high"))
        return this.$t("dataAnalyzer.currentCondition.SI21");
      return "-";
    },
    disasterRisk(risk?: string) {
      const riskLower = risk?.toLowerCase();
      if (riskLower?.includes("low risk"))
        return riskLower?.replace(
          "low risk",
          this.$t("dataAnalyzer.currentConditionDetail.SI23"),
        );
      if (riskLower?.includes("moderate risk"))
        return riskLower?.replace(
          "moderate risk",
          this.$t("dataAnalyzer.currentConditionDetail.SI22"),
        );
      if (riskLower?.includes("high risk"))
        return riskLower?.replace(
          "high risk",
          this.$t("dataAnalyzer.currentConditionDetail.SI21"),
        );
      if (riskLower?.includes("no risk"))
        return riskLower?.replace(
          "no risk",
          this.$t("dataAnalyzer.currentConditionDetail.SI33"),
        );
      if (riskLower?.includes("meter risk"))
        return riskLower?.replace(
          "meter risk",
          this.$t("dataAnalyzer.currentConditionDetail.SI34"),
        );
      return "-";
    },
    initiateMap() {
      if (this.mapPolygon && this.mapPolygon.getArea()) {
        let polygonFeature;
        let vectorLayer;

        // remove old polygon from detail map
        this.$data.detailMap?.getAllLayers().forEach((layer) => {
          if (layer.get("name") === ADDED_VECTOR_LAYER) {
            this.$data.detailMap?.removeLayer(layer);
          }
        });
        // remove old polygon from heat map
        this.$data.heatMap?.getAllLayers().forEach((layer) => {
          if (layer.get("name") === ADDED_VECTOR_LAYER) {
            this.$data.heatMap?.removeLayer(layer);
          }
        });

        if (this.mapPolygon.getType() === "MultiPolygon") {
          polygonFeature = new Feature<MultiPolygon>(this.mapPolygon);
          vectorLayer = new VectorLayer({
            source: new VectorSource<MultiPolygon>({
              features: [polygonFeature],
            }),
          });
        } else {
          polygonFeature = new Feature<Polygon>(this.mapPolygon);
          vectorLayer = new VectorLayer({
            source: new VectorSource<Polygon>({
              features: [polygonFeature],
            }),
          });
        }

        vectorLayer.setZIndex(Infinity);
        vectorLayer.set("name", ADDED_VECTOR_LAYER);

        const imgLyr = this.$data.imgLayer;

        vectorLayer?.getSource()?.on("addfeature", function () {
          imgLyr?.setExtent(vectorLayer?.getSource()?.getExtent());
        });

        this.$data.imgLayer?.on("postrender", function (e) {
          const vectorContext = getVectorContext(e);
          const context = e.context;
          if (context instanceof CanvasRenderingContext2D) {
            context.globalCompositeOperation = "destination-in";
            vectorLayer?.getSource()?.forEachFeature(function (feature) {
              vectorContext.drawFeature(feature, style);
            });
            context.globalCompositeOperation = "source-over";
          }
        });

        // adding layer of polygon into map
        this.$data.detailMap?.addLayer(vectorLayer);
        this.$data.heatMap?.addLayer(vectorLayer);

        // zoom to polygon
        const transExtent = this.mapPolygon.getExtent();
        this.$data.detailMap?.getView().fit(transExtent, {
          maxZoom: 10,
        });
        this.$data.heatMap?.getView().fit(transExtent, {
          maxZoom: 15,
        });
      }
    },
    getData() {
      console.log("get data site-information");
      const data = {
        section_type: "site_information",
        session_id: this.auth?.sessionId || "",
      };
      return axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<SiteInformationResDto>) => {
          const siteInformation = res.data.result.site_information;
          this.injectedSiteInformation?.set(siteInformation);
          this.$data.data = siteInformation;
        });
    },
  },
  mounted() {
    const baseMapOSM = new TileLayer({
      source: new OSM(),
      properties: {
        name: "osm",
      },
    });

    const overviewMapControl = new OverviewMap({
      className: "ol-overviewmap ol-custom-overviewmap",
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      collapsed: false,
      view: new View({
        maxZoom: 2,
      }),
    });

    const polygonFeature = new Feature<Polygon>(
      this?.injectedPolygon?.get() || undefined,
    );

    const vl = new VectorLayer({
      source: new VectorSource<Polygon>({
        features: [polygonFeature],
      }),
      style: new Style({
        fill: new Fill({
          color: "transparent",
        }),
        stroke: new Stroke({
          color: "#3399CC",
          width: 1.25,
        }),
      }),
    });

    const newMap = new Map({
      layers: [baseMapOSM, vl],
      target: "detail-map-target",
      view: new View({
        // center: getCenter(this.mapStore.polygon?.getExtent()),
        center: fromLonLat([115, 6]),
        zoom: 5,
        constrainResolution: false,
      }),
      controls: [overviewMapControl],
      interactions: [],
    });

    const baseMapOSM2 = new TileLayer({
      className: "base-osm2",
      source: new OSM(),
      properties: {
        name: "osm",
      },
    });

    const source = new ImageWMS({
      url: "https://gis.scenecoalition.org/geoserver/nbs/wms",
      params: {
        LAYERS: "nbs:historical_deforestation",
        VERSION: "1.3",
        FORMAT: "image/png",
      },
      serverType: "geoserver",
    });

    const imgLayer = new ImageLayer({ source });

    const vl2 = new VectorLayer({
      source: new VectorSource<Polygon>({
        features: [polygonFeature],
      }),
      style: new Style({
        fill: new Fill({
          color: "transparent",
        }),
        stroke: new Stroke({
          color: "#3399CC",
          width: 1.25,
        }),
      }),
    });

    // vl2?.getSource()?.on("addfeature", function () {
    //   imgLayer.setExtent(vl2?.getSource()?.getExtent());
    // });

    // imgLayer.on("postrender", function (e) {
    //   const vectorContext = getVectorContext(e);
    //   const context = e.context;
    //   if (context instanceof CanvasRenderingContext2D) {
    //     context.globalCompositeOperation = "destination-in";
    //     vl2?.getSource()?.forEachFeature(function (feature) {
    //       vectorContext.drawFeature(feature, style);
    //     });
    //     context.globalCompositeOperation = "source-over";
    //   }
    // });

    const newMap2 = new Map({
      layers: [baseMapOSM2, imgLayer, vl2],
      target: "heat-map-target",
      view: new View({
        // center: getCenter(this.mapStore.polygon?.getExtent()),
        center: fromLonLat([115, 6]),
        zoom: 5,
        constrainResolution: false,
      }),
      controls: [],
      interactions: [],
    });

    this.$data.detailMap = newMap;
    this.$data.heatMap = newMap2;
    this.$data.imgLayer = imgLayer;

    if (
      process.browser &&
      this.siteInformationInject &&
      !this.$data.historicalDeforestationChart
    ) {
      this.$data.historicalDeforestationChart = initHistoricalDeforestation(
        document.getElementById("historical-deforestation-chart"),
        HISTORICAL_DEFORESTATION_CHART_OPTION(
          this.injectedSiteInformation?.get()?.annual_deforestation_rate
            .graph_data,
        ),
      );
    }

    this.initiateMap();
  },

  computed: {
    driverList(): {
      item: {
        area: string;
        area_pct: string;
        driver: string;
      };
      index: number;
    }[] {
      return (
        this.injectedSiteInformation
          ?.get()
          ?.driver_of_deforestation.driver_list.map((item, index) => ({
            item,
            index: index + 1,
          })) ?? []
      );
    },
    mapPolygon(): Polygon | null | undefined {
      return this.injectedPolygon?.get();
    },
    computedIsVisible(): boolean {
      return this.isVisible;
    },
    siteInformationInject(): SiteInformationDto | undefined {
      return this.injectedSiteInformation?.get() ?? undefined;
    },
    peatlandMangroveDesc(): string {
      const siteInformation = this.injectedSiteInformation?.get();
      if (!siteInformation) return "";

      if (
        siteInformation.peatland_mangrove.mangrove > 0 &&
        siteInformation.peatland_mangrove.peatland > 0
      )
        return this.$t("dataAnalyzer.currentConditionDetail.SI11", {
          X1: siteInformation.peatland_mangrove.peatland ?? 0,
          X2: siteInformation.peatland_mangrove.mangrove ?? 0,
        });

      if (
        siteInformation.peatland_mangrove.mangrove === 0 &&
        siteInformation.peatland_mangrove.peatland === 0
      )
        return this.$t("dataAnalyzer.currentConditionDetail.SI48");

      if (siteInformation.peatland_mangrove.mangrove > 0)
        return this.$t("dataAnalyzer.currentConditionDetail.SI47", {
          X1: siteInformation.peatland_mangrove.mangrove,
        });

      if (siteInformation.peatland_mangrove.peatland > 0)
        return this.$t("dataAnalyzer.currentConditionDetail.SI46", {
          X1: siteInformation.peatland_mangrove.peatland,
        });

      return "";
    },
    location() {
      const adm =
        this.injectedSiteInformation?.get()?.administrative_boundaries;
      if (!adm) return "";
      return adm.district + ", " + adm.province + ", " + adm.country;
    },
    deforestationRate() {
      return this.injectedSiteInformation?.get()?.annual_deforestation_rate
        .change === "0"
        ? this.t("dataAnalyzer.currentConditionDetail.SI45")
        : this.t("dataAnalyzer.currentConditionDetail.SI44", {
            X1: this.injectedSiteInformation?.get()?.annual_deforestation_rate
              .change,
            X2:
              this.injectedSiteInformation
                ?.get()
                ?.annual_deforestation_rate.pct.toFixed(2) ?? 0,
            X3:
              Number(
                this.injectedSiteInformation?.get()?.annual_deforestation_rate
                  .annual,
              ).toFixed(2) ?? 0,
          });
    },
  },
  watch: {
    // computedIsVisible() {
    //   console.log("is visible changed");
    //   if (!this.isVisible) {
    //     return;
    //   }

    //   console.log('initiate')
    //   this.initiateMap();
    // },
    mapPolygon() {
      if (!this.$data.initiated) {
        this.initiateMap();
      }
    },
    siteInformationInject(val: SiteInformationDto) {
      if (process.browser && val && !this.$data.historicalDeforestationChart) {
        this.$data.historicalDeforestationChart = initHistoricalDeforestation(
          document.getElementById("historical-deforestation-chart"),
          HISTORICAL_DEFORESTATION_CHART_OPTION(
            this.injectedSiteInformation?.get()?.annual_deforestation_rate
              .graph_data,
          ),
        );
      }
    },
  },
  beforeUnmount() {
    this.$data?.historicalDeforestationChart?.dispose();
  },
});
</script>

<template>
  <!-- <ApiHandler :api-callback="getData"> -->
  <div id="currentConditionDetailSiteInformation" :class="isModal ? '' : ''">
    <!-- SECTION 1 SITE INFORMATION -->
    <section :class="isModal ? 'px-4' : ''">
      <!-- <div :class="isModal ? 'mb-5' : 'd-none'">
          <h5 class="fw-bold text-neutral-900 text-center">
            // UNUSED COPY
            {{ $t("dataAnalyzer.currentCondition.SI1") }}
          </h5>
          <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
        </div> -->
      <div
        class="border border-3 border-neutral-200 shadow-none mb-4-5 p-4 rounded-3"
        :class="isModal ? 'administrative-boundaries-section' : ''"
      >
        <div class="d-flex flex-row gap-4-5">
          <div class="">
            <div
              id="detail-map-target"
              class="rounded-4 shadow overflow-hidden"
              style="height: 180px; width: 180px; aspect-ratio: 1/1"
            ></div>
          </div>
          <div class="d-flex flex-column">
            <h6 class="mb-2 fs-6-5">
              {{ $t("dataAnalyzer.currentConditionDetail.SI1") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; height: 30px; width: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.SI1") }}
                  </div>
                </template>
              </Popper>
            </h6>
            <p class="fs-8 mb-4">
              {{
                $t("dataAnalyzer.currentConditionDetail.SI2", {
                  X1: location,
                  X2: injectedSiteInformation?.get()?.administrative_boundaries
                    .project_area,
                })
              }}
            </p>
            <h6 class="mb-2 fs-6-5">
              {{ $t("dataAnalyzer.currentConditionDetail.SI3") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; height: 30px; width: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.SI2") }}
                  </div>
                </template>
              </Popper>
            </h6>
            <p class="fs-8">
              {{
                $t("dataAnalyzer.currentConditionDetail.SI4", {
                  X1:
                    injectedSiteInformation?.get()?.administrative_boundaries
                      .forest_pct ?? 0,
                  X2:
                    injectedSiteInformation?.get()?.administrative_boundaries
                      .protect_pct ?? 0,
                })
              }}
            </p>
          </div>
        </div>
      </div>

      <!-- SECTION 2 SITE INFORMATION -->
      <div class="container pr-0">
        <div class="row g-4-5 mb-5">
          <div class="col-7 px-0">
            <div class="d-flex flex-column pr-3">
              <div
                class="d-flex flex-row gap-4 border border-3 border-neutral-200 shadow-none p-4 rounded-3 mb-4-5"
              >
                <img
                  src="@/assets/images/data-analyzer/detail-elevation.png"
                  alt="detail-elevation"
                  class="rounded-3 shadow-sm"
                  style="width: 200px"
                />
                <div class="d-flex flex-column">
                  <h6 class="mb-2 fs-6-5">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI5") }}
                    <Popper placement="bottom-end">
                      <Icon
                        name="ph:info"
                        style="margin-bottom: 2px; height: 30px; width: 30px"
                        class="pointer"
                      />
                      <template #content>
                        <div
                          class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                        >
                          {{ $t("information.SI3") }}
                        </div>
                      </template>
                    </Popper>
                  </h6>
                  <p class="fs-8 mb-3 text-green-darker">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI6") }}
                  </p>
                  <p class="fs-8 mb-2 fw-medium">
                    {{
                      injectedSiteInformation?.get()?.elevation.elevation_class
                    }}
                  </p>
                </div>
              </div>
              <div
                class="d-flex flex-row gap-4-5 border border-3 border-neutral-200 shadow-none p-4 rounded-3"
              >
                <div class="p-0">
                  <h6 class="mb-1 fs-6-5">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI8") }}
                    <Popper placement="bottom-end">
                      <Icon
                        name="ph:info"
                        style="margin-bottom: 2px; height: 30px; width: 30px"
                        class="pointer"
                      />
                      <template #content>
                        <div
                          class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                        >
                          This dataset provides a detailed snapshot of land
                          cover within the project area as of 2020, highlighting
                          the proportions of each land cover category based on
                          the interpretation of Landsat imagery and GLAD's land
                          cover data. It includes reclassified land cover types
                          such as natural forests, primary humid tropical
                          forests from 2001, and palm oil plantations, which are
                          significant deforestation drivers in Southeast Asia.
                          The data, essential for assessing environmental
                          conditions and planning Nature-Based Solutions (NBS),
                          is derived from various sources including Hansen et
                          al. (2022) and Vanctusem et al. (2021). It is
                          important to note that this land cover data may
                          underestimate certain forest types, such as deciduous
                          forests in subtropical regions, and the classification
                          of tree plantations might overlook complexities like
                          intercropping in smallholder plantations.
                        </div>
                      </template>
                    </Popper>
                  </h6>
                  <p class="fs-8 mb-3 text-green-darker">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI9") }}
                  </p>
                  <div class="row gy-2">
                    <div
                      v-for="item in injectedSiteInformation?.get()
                        ?.land_cover ?? []"
                      :key="item.lc_class"
                      class="d-flex col-6 gap-3 align-items-center"
                    >
                      <LandcoverIcon :icon-type="item.lc_class" size="1em" />
                      <div>
                        <p class="fs-7 fw-light">
                          {{ renderLandCoverTitle(item.lc_class) }}
                        </p>
                        <h6 class="fw-semibold fs-5">{{ item.area_ha }} ha</h6>
                        <p class="fw-semibold fs-7">{{ item.area_pct }}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-5 pl-3 pr-0" style="padding-right: 0px">
            <div
              class="d-flex flex-column align-items-center border border-3 border-neutral-200 shadow-none p-4 rounded-3 h-100"
            >
              <img
                src="@/assets/images/data-analyzer/peat.png"
                alt="detail-elevation"
                class="mb-4-5"
                style="width: 262px"
              />
              <div class="w-100 mb-4">
                <h6 class="mb-2 fs-6-5">
                  {{ $t("dataAnalyzer.currentConditionDetail.SI10") }}
                  <Popper placement="bottom-end">
                    <Icon
                      name="ph:info"
                      style="margin-bottom: 2px; height: 30px; width: 30px"
                      class="pointer"
                    />
                    <template #content>
                      <div
                        class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                      >
                        {{ $t("information.SI5") }}
                      </div>
                    </template>
                  </Popper>
                </h6>
                {{ peatlandMangroveDesc }}
              </div>
              <div class="w-100 d-flex flex-column gap-3">
                <div
                  v-if="
                    injectedSiteInformation?.get()?.peatland_mangrove.peatland
                  "
                  class="w-100"
                >
                  <div
                    class="rounded-3 border-1 border border-primary-100 bg-white text-center p-2 h-100 all-center flex-column"
                  >
                    <p class="fw-bold fs-7">
                      {{
                        injectedSiteInformation?.get()?.peatland_mangrove
                          .peatland
                      }}
                      Ha
                    </p>
                    <p class="fs-9">
                      {{ $t("dataAnalyzer.currentConditionDetail.SI12") }}
                    </p>
                  </div>
                </div>
                <div
                  v-if="
                    injectedSiteInformation?.get()?.peatland_mangrove.mangrove
                  "
                  class="w-100"
                >
                  <div
                    class="rounded-3 border-1 border border-primary-100 bg-white text-center p-2 h-100 all-center flex-column"
                  >
                    <p class="fw-bold fs-7">
                      {{
                        injectedSiteInformation?.get()?.peatland_mangrove
                          .mangrove
                      }}
                      Ha
                    </p>
                    <p class="fs-9">
                      {{ $t("dataAnalyzer.currentConditionDetail.SI13") }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <!-- <p class="fs-9 text-green-darker">
                {{ $t("dataAnalyzer.currentConditionDetail.SI7") }}
              </p> -->
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3 SITE INFORMATION -->
    <!-- <section class="mb-5" :class="isModal ? 'px-4' : ''">
        <div class="row g-3">
          <div class="col-sm-8">ini</div>
          <div class="col-sm-4">
            <img
              src="@/assets/images/condition-detail/mangrove-img.jpeg"
              alt="elevation-level"
              class="w-100 rounded-3 shadow-sm mb-2"
            />
            <h6 class="mb-1">
              {{ $t("dataAnalyzer.currentConditionDetail.SI10") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; height: 30px; width: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("information.SI5") }}
                  </div>
                </template>
              </Popper>
            </h6>
            <p class="fs-8 mb-2">
              {{ peatlandMangroveDesc }}
            </p>
            <div class="row g-3">
              <div
                v-if="
                  injectedSiteInformation?.get()?.peatland_mangrove.peatland
                "
                class="col-md-6"
              >
                <div
                  class="rounded-3 border-1 bg-neutral-100 text-center p-2 shadow-sm h-100 all-center flex-column"
                >
                  <p class="fw-bold fs-7">
                    {{
                      injectedSiteInformation?.get()?.peatland_mangrove.peatland
                    }}
                    Ha
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI12") }}
                  </p>
                </div>
              </div>
              <div
                v-if="
                  injectedSiteInformation?.get()?.peatland_mangrove.mangrove
                "
                class="col-md-6"
              >
                <div
                  class="rounded-3 border-1 bg-neutral-100 text-center p-2 shadow-sm h-100 all-center flex-column"
                >
                  <p class="fw-bold fs-7">
                    {{
                      injectedSiteInformation?.get()?.peatland_mangrove.mangrove
                    }}
                    Ha
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI13") }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> -->

    <!-- SECTION 4 SITE INFORMATION -->
    <section :class="isModal ? 'px-4' : ''" class="mb-5">
      <div class="row g-3">
        <div class="col-md-6 mt-0">
          <h6 class="mb-1 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.SI14") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                >
                  {{ $t("information.SI6") }}
                </div>
              </template>
            </Popper>
          </h6>
          <div
            class="border-start border-text-light-base-main pl-2 my-3"
            style="border-width: 8px !important"
          >
            <p class="fs-7 fw-semibold">
              {{ $t("dataAnalyzer.currentConditionDetail.SI15") }}
              <!-- {{
                injectedSiteInformation?.get()?.administrative_boundaries
                  .district
              }} -->
            </p>
          </div>
          <!-- <p class="fs-8 mb-2 text-green-darker">
              {{
                $t("dataAnalyzer.currentConditionDetail.SI15", {
                  X1: injectedSiteInformation?.get()?.driver_of_deforestation
                    .driver_text,
                })
              }}
            </p> -->
          <div
            id="historical-deforestation-chart"
            class="mx-md-0 mx-auto"
          ></div>
        </div>
        <div class="col-md-6 mt-0">
          <div
            class="all-center flex-column text-center shadow-sm h-100 gap-4 border border-3 border-neutral-200 shadow-none p-4 rounded-3"
          >
            <p class="fs-7 fw-light">{{ deforestationRate }}</p>
            <div class="">
              <p class="fs-4 fw-semibold text-neutral-1000">
                {{
                  Math.abs(
                    Number(
                      injectedSiteInformation?.get()?.annual_deforestation_rate
                        .annual,
                    ),
                  )
                }}
                {{ $t("dataAnalyzer.currentConditionDetail.SI35") }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5 SITE INFORMATION -->
    <section :class="isModal ? 'px-4' : ''" class="mb-5">
      <div class="row g-3 mb-4">
        <div class="col-md-6">
          <h6 class="mb-1 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.SI16") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                >
                  {{ $t("information.SI7") }}
                </div>
              </template>
            </Popper>
          </h6>
          <p class="fs-8 mb-2 text-neutral-700">
            {{
              $t("dataAnalyzer.currentConditionDetail.SI20", {
                X1: deforestationRiskType(
                  injectedSiteInformation?.get()?.deforestation_risk.risk_type,
                ),
              })
            }}
          </p>
          <div class="d-flex gap-3">
            <div
              id="heat-map-target"
              class="rounded-3 overflow-hidden heat-map shadow-sm"
              style="height: 300px; width: 300px"
            ></div>
            <div class="d-flex gap-1 flex-column">
              <div class="d-flex gap-2 align-items-center">
                <div
                  class="rounded-circle"
                  style="
                    height: 10px;
                    width: 10px;
                    margin-bottom: 1px;
                    background-color: rgba(213, 51, 44, 1);
                  "
                ></div>
                <div class="fs-8 text-neutral-700 fw-medium">
                  {{ $t("dataAnalyzer.currentConditionDetail.SI21") }}
                </div>
              </div>
              <div class="d-flex gap-2 align-items-center">
                <div
                  class="rounded-circle"
                  style="
                    height: 10px;
                    width: 10px;
                    margin-bottom: 1px;
                    background-color: rgba(242, 210, 83, 1);
                  "
                ></div>
                <div class="fs-8 text-neutral-700 fw-medium">
                  {{ $t("dataAnalyzer.currentConditionDetail.SI22") }}
                </div>
              </div>
              <div class="d-flex gap-2 align-items-center">
                <div
                  class="rounded-circle"
                  style="
                    height: 10px;
                    width: 10px;
                    margin-bottom: 1px;
                    background-color: rgba(245, 254, 157, 1);
                  "
                ></div>
                <div class="fs-8 text-neutral-700 fw-medium">
                  {{ $t("dataAnalyzer.currentConditionDetail.SI23") }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <h6 class="mb-1 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.SI24") }}
            <Icon
              name="ph:info"
              style="margin-bottom: 2px; height: 30px; width: 30px"
            />
          </h6>
          <p class="fs-8 mb-2 text-green-darker">
            Deforestation in this project area in the past 10 year is driven by:
          </p>
          <div class="d-flex flex-column gap-3">
            <div
              v-for="item in driverList"
              :key="`driver-${item.index}`"
              class="d-flex align-items-center justify-content-between gap-3"
            >
              <div class="d-flex align-items-center gap-3 flex-1">
                <div
                  class="all-center text-white rounded-circle fs-8"
                  style="
                    height: 31.5px;
                    width: 31.5px;
                    background-color: rgba(26, 32, 44, 1);
                  "
                >
                  {{ item.index }}
                </div>
                <div class="flex-1 fs-7 fw-bold text-neutral-800">
                  {{ renderDriverOfDeforestationTitle(item.item.driver) }}
                </div>
              </div>
              <div class="fw-bold fs-7 text-neutral-900 text-end">
                ({{ item.item.area }}, {{ item.item.area_pct }})
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row g-3 mb-5">
        <!-- <div class="col-md-4">
            <img
              src="@/assets/images/condition-detail/disaster-risk-img.jpeg"
              alt="disaster-risk"
              class="w-100 rounded-3 shadow-sm h-100"
            />
          </div> -->
        <div class="col-md-12">
          <h6 class="mb-1 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.SI26") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                >
                  <i18n-t tag="p" keypath="information.SI9">
                    <template #newline><br /></template>
                  </i18n-t>
                </div>
              </template>
            </Popper>
          </h6>
          <p class="fs-8 mb-2 text-green-darker">
            {{ $t("dataAnalyzer.currentConditionDetail.SI27") }}
          </p>
          <div class="row g-4">
            <div class="col-sm-3 col-6">
              <div
                class="border border-3 border-neutral-200 rounded-3 d-flex align-items-center flex-row gap-2 py-4 px-4 h-100"
                :class="isModal ? 'bg-white' : ''"
              >
                <NbsIconConditionDetailFloodRisk
                  filled
                  style="width: 50px; height: 50px"
                  class="mb-2"
                />
                <div class="">
                  <p class="fs-8 fw-bold">
                    {{
                      disasterRisk(
                        injectedSiteInformation?.get()?.disaster_risk.floods,
                      )
                    }}
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI29") }}
                  </p>
                </div>
              </div>
            </div>
            <div class="col-sm-3 col-6">
              <div
                class="border border-3 border-neutral-200 rounded-3 d-flex align-items-center flex-row gap-2 py-4 px-4 h-100"
                :class="isModal ? 'bg-white' : ''"
              >
                <NbsIconConditionDetailLandslideRisk
                  filled
                  style="width: 50px; height: 50px"
                  class="mb-2"
                />
                <div class="">
                  <p class="fs-8 fw-bold">
                    {{
                      disasterRisk(
                        injectedSiteInformation?.get()?.disaster_risk
                          .landslides,
                      )
                    }}
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI30") }}
                  </p>
                </div>
              </div>
            </div>
            <div class="col-sm-3 col-6">
              <div
                class="border border-3 border-neutral-200 rounded-3 d-flex align-items-center flex-row gap-2 py-4 px-4 h-100"
                :class="isModal ? 'bg-white' : ''"
              >
                <NbsIconConditionDetailDroughtRisk
                  filled
                  style="width: 50px; height: 50px"
                  class="mb-2"
                />
                <div class="">
                  <p class="fs-8 fw-bold">
                    {{
                      disasterRisk(
                        injectedSiteInformation?.get()?.disaster_risk.drought,
                      )
                    }}
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI31") }}
                  </p>
                </div>
              </div>
            </div>
            <div class="col-sm-3 col-6">
              <div
                class="border border-3 border-neutral-200 rounded-3 d-flex align-items-center flex-row gap-2 py-4 px-4 h-100"
                :class="isModal ? 'bg-white' : ''"
              >
                <img
                  src="@/assets/images/condition-detail/cyclone.png"
                  style="width: 50px; height: 50px"
                  class="mb-2"
                />
                <div class="">
                  <p class="fs-8 fw-bold">
                    {{
                      disasterRisk(
                        injectedSiteInformation?.get()?.disaster_risk.cyclone,
                      )
                    }}
                  </p>
                  <p class="fs-9">
                    {{ $t("dataAnalyzer.currentConditionDetail.SI32") }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  <!-- </ApiHandler> -->
</template>

<style lang="scss">
.bg-section {
  background: url("assets/images/condition-detail/bg-site-information.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  height: 1900px;
}

#historical-deforestation-chart {
  width: 450px;
  height: 187px;
}

.administrative-boundaries-section {
  background: linear-gradient(
    285deg,
    #fff 0.47%,
    rgba(255, 255, 255, 0.14) 112.37%
  );

  box-shadow: 5px 7px 11px 0 rgba(0, 0, 0, 0.05);
  backdrop-filter: blur(17.5px);
}

#currentConditionDetailSiteInformation .ol-overviewmap-map {
  width: 50px;
  height: 50px;
  border-radius: 3.61px;
  border: 1.805px solid #fff;
  background:
    linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%),
    url(<path-to-image>),
    lightgray 50% / cover no-repeat;
  box-shadow: 0 3.61003px 3.61003px 0 rgba(0, 0, 0, 0.25);
}

#currentConditionDetailSiteInformation .ol-overviewmap-box {
  border: 1px solid rgba(0, 0, 0, 0.67);
  background-color: #efefef;
  opacity: 0.67;
}

#currentConditionDetailSiteInformation .ol-overviewmap button {
  display: none;
}

#currentConditionDetailSiteInformation .ol-overviewmap {
  top: 0.5em;
  bottom: unset;
}
</style>
