<script lang="ts">
import { Feature, Map, View } from "ol";
import { OverviewMap } from "ol/control";
import { MultiPolygon, Polygon } from "ol/geom";
import ImageLayer from "ol/layer/Image";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import { fromLonLat } from "ol/proj";
import { ImageWMS, OSM } from "ol/source";
import VectorSource from "ol/source/Vector";
import { Fill, Stroke, Style } from "ol/style";
import {
  natureProvider,
  polygonProvider,
  TPolygonProvider,
  type TNatureProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const { t } = useI18n();
    const injectedNature = inject<TNatureProvider>(natureProvider);

    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);

    const TIGER_CONSERVATION_CATEGORY = [
      { key: "scl_restoration", text: "Restoration" },
      { key: "scl_restoration_fragment", text: "Restoration Fragment" },
      { key: "scl_species", text: "Species" },
      { key: "scl_species_fragment", text: "Species Fragment" },
      { key: "scl_survey", text: "Survey" },
      { key: "scl_survey_fragment", text: "Survey Fragment" },
    ];

    return {
      injectedNature,
      TIGER_CONSERVATION_CATEGORY,
      injectedPolygon,
      t,
    };
  },
  data() {
    return {
      kbaMap: null as Map | null,
    };
  },
  computed: {
    nature12() {
      return this.injectedNature?.get()?.kba.area_ha === "0" &&
        this.injectedNature?.get()?.kba.kba_name === ""
        ? this.t("dataAnalyzer.currentConditionDetail.N12")
        : this.t("dataAnalyzer.currentConditionDetail.N3", {
            X1: this.injectedNature?.get()?.kba.kba_name,
            X2: this.injectedNature?.get()?.kba.area_ha,
          });
    },
    nature14() {
      return this.injectedNature?.get()?.tcl?.items?.length &&
        this.injectedNature?.get()?.tcl?.text !== ""
        ? this.t("dataAnalyzer.currentConditionDetail.N14", {
            X1: this.injectedNature?.get()?.tcl.text,
          })
        : this.t("dataAnalyzer.currentConditionDetail.N16");
    },
    mapPolygon(): Polygon | null | undefined {
      return this.injectedPolygon?.get();
    },
  },
  methods: {
    initiateMap() {
      if (this.mapPolygon && this.mapPolygon.getArea()) {
        let polygonFeature;
        let vectorLayer;

        // remove old polygon from detail map
        this.$data.kbaMap?.getAllLayers().forEach((layer) => {
          if (layer.get("name") === ADDED_VECTOR_LAYER) {
            this.$data.kbaMap?.removeLayer(layer);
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

        // adding layer of polygon into map
        this.$data.kbaMap?.addLayer(vectorLayer);

        // zoom to polygon
        const transExtent = this.mapPolygon.getExtent();
        this.$data.kbaMap?.getView().fit(transExtent, {
          maxZoom: 15,
        });
      }
    },
  },
  mounted() {
    const baseMapOSM = new TileLayer({
      source: new OSM(),
      properties: {
        name: "osm",
      },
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

    const source = new ImageWMS({
      url: "https://gis.scenecoalition.org/geoserver/nbs/wms",
      params: {
        LAYERS: "nbs:key_biodiversity_area",
        VERSION: "1.3",
        FORMAT: "image/png",
      },
      serverType: "geoserver",
    });

    const imgLayer = new ImageLayer({ source });

    const newMap = new Map({
      layers: [baseMapOSM, imgLayer, vl],
      target: "kba-map-target",
      view: new View({
        // center: getCenter(this.mapStore.polygon?.getExtent()),
        center: fromLonLat([115, 6]),
        maxZoom: 15,
        constrainResolution: false,
        padding: [5, 20, 5, 250],
      }),
      controls: [],
      interactions: [],
    });

    this.$data.kbaMap = newMap;

    this.initiateMap();
  },
});
</script>

<template>
  <!-- SECTION 1 -->
  <div
    id="currentConditionDetailNature"
    class="text-green-darker"
    :class="isModal ? '' : ''"
  >
    <!-- SECTION 1 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <h6 class="mb-1 text-left">
        {{ $t("dataAnalyzer.currentCondition.N9") }}
        <Popper placement="bottom-end">
          <Icon
            name="ph:info"
            style="margin-bottom: 2px; height: 30px; width: 30px"
            class="pointer"
          />
          <template #content>
            <div
              class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-xs"
            >
              {{ $t("information.N3") }}
            </div>
          </template>
        </Popper>
      </h6>
      <p class="fs-8 mb-3 text-left">
        {{ $t("dataAnalyzer.currentConditionDetail.N7") }}
      </p>
      <div class="row g-3">
        <div class="col-md-4 col-6">
          <div class="border border-2 border-neutral-300 rounded-3 p-4 bg-item">
            <div class="d-flex flex-row align-items-center gap-2 mb-3">
              <NbsIconConditionDetailFrog filled class="fs-4 me-1" />
              <p class="fs-7">
                {{ $t("dataAnalyzer.currentCondition.N10") }}
              </p>
            </div>
            <p class="text-center fw-semibold green-darker fs-1">
              {{ injectedNature?.get()?.wildlife.amphibi }}
            </p>
            <p class="fs-8 text-center text-neutral-900">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div class="border border-2 border-neutral-300 rounded-3 p-4 bg-item">
            <div class="d-flex flex-row align-items-center gap-2 mb-3">
              <NbsIconConditionDetailDove filled class="fs-4 me-1" />
              <p class="fs-7">
                {{ $t("dataAnalyzer.currentCondition.N11") }}
              </p>
            </div>
            <p class="text-center fw-semibold green-darker fs-1">
              {{ injectedNature?.get()?.wildlife.bird }}
            </p>
            <p class="fs-8 text-center text-neutral-900">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div class="border border-2 border-neutral-300 rounded-3 p-4 bg-item">
            <div class="d-flex flex-row align-items-center gap-2 mb-3">
              <NbsIconConditionDetailTiger filled class="fs-4 me-1" />
              <p class="fs-7">
                {{ $t("dataAnalyzer.currentCondition.N12") }}
              </p>
            </div>
            <p class="text-center fw-semibold green-darker fs-1">
              {{ injectedNature?.get()?.wildlife.mammal }}
            </p>
            <p class="fs-8 text-center text-neutral-900">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div class="border border-2 border-neutral-300 rounded-3 p-4 bg-item">
            <div class="d-flex flex-row align-items-center gap-2 mb-3">
              <NbsIconConditionDetailSnake filled class="fs-4 me-1" />
              <p class="fs-7">
                {{ $t("dataAnalyzer.currentCondition.N13") }}
              </p>
            </div>
            <p class="text-center fw-semibold green-darker fs-1">
              {{ injectedNature?.get()?.wildlife.reptile }}
            </p>
            <p class="fs-8 text-center text-neutral-900">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <!-- <div class="col-md-4 col-6">
          <div
            class="border border-2 border-neutral-300 rounded-3 p-4 bg-item"
          >
            <div class="d-flex flex-row align-items-center gap-2 mb-3">
              <NbsIconConditionDetailFishes filled class="fs-4 me-1" />
              <p class="fs-7">
                {{ $t("dataAnalyzer.currentCondition.N14") }}
              </p>
            </div>
            <p class="text-center fw-semibold green-darker fs-1">
              {{ injectedNature?.get()?.wildlife.reptile }}
            </p>
            <p class="fs-8 text-center text-neutral-900">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div> -->
        <div class="col-md-4 col-6">
          <div class="bg-green-darker rounded-3 p-4 text-white h-100 shadow-sm">
            <p class="fs-7 text-neutral-300 mt-1">
              {{ $t("dataAnalyzer.currentConditionDetail.N8") }}
            </p>
            <p class="fs-1 mt-2 fw-semibold text-white">
              {{ injectedNature?.get()?.wildlife.sum_all }}
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
            <p class="fs-7 text-neutral-400">
              {{ $t("dataAnalyzer.currentConditionDetail.N9") }}
            </p>
          </div>
        </div>
      </div>
    </section>
    <!-- <div :class="isModal ? 'mb-5' : 'd-none'">
      <h5 class="fw-bold text-neutral-900 text-center">
        {{ $t("dataAnalyzer.currentCondition.N1") }}
      </h5>
      <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
    </div> -->

    <!-- SECTION 2 -->
    <section :class="isModal ? 'px-4' : ''" class="mb-4-5">
      <div class="row g-4">
        <div class="col-md-5">
          <h6 class="mb-2 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.N4") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-xs"
                >
                  {{ $t("information.N2") }}
                </div>
              </template>
            </Popper>
          </h6>
          <p class="fs-8 mb-3 text-left">
            {{ $t("dataAnalyzer.currentConditionDetail.N5") }}
          </p>
          <div
            class="d-flex flex-row align-items-center border border-2 border-neutral-300 rounded-3 p-4"
          >
            <div class="h-100">
              <div class="mt-2 mb-3">
                <div
                  class="d-flex flex-column pl-3 border-start border-4 border-primary-600"
                >
                  <p class="fw-semibold text-green-darker fs-1">
                    {{ injectedNature?.get()?.flii.index }}*
                  </p>
                  <p class="fs-7 fw-medium text-neutral-900">
                    {{ injectedNature?.get()?.flii.integrity }}
                  </p>
                </div>
              </div>
              <p class="text-neutral-600 fs-7 fw-medium">
                {{ `*${injectedNature?.get()?.flii.meaning}` }}
                <!-- {{ $t("dataAnalyzer.currentConditionDetail.N6") }} -->
              </p>
            </div>
            <div class="h-100">
              <NbsIconConditionDetailFliiBar
                filled
                style="height: auto; width: 162px"
              />
            </div>
          </div>
        </div>

        <div class="col-md-7">
          <h6 class="mb-2 fs-6-5">
            {{ $t("dataAnalyzer.currentConditionDetail.N1") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-xs"
                >
                  {{ $t("information.N1") }}
                </div>
              </template>
            </Popper>
          </h6>
          <p class="fs-8 mb-3 text-left">
            {{
              $t("dataAnalyzer.currentConditionDetail.N3", {
                X1: injectedNature?.get()?.kba.kba_name || "",
              })
            }}
          </p>
          <div class="position-relative">
            <div
              id="kba-map-target"
              class="rounded-4 shadow overflow-hidden"
              style="
                width: 545px;
                height: 280px;
                border-radius: 12px;
                border: 3px solid rgba(241, 244, 248, 1);
              "
            ></div>
            <div
              class="position-absolute bg-white rounded-4 border border-2 border-neutral-200 py-3 px-2 d-flex flex-column text-center gap-2"
              style="top: 33px; left: 14px; max-width: 200px"
            >
              <p class="text-neutral-900 fs-7 fw-semibold">
                {{ $t("dataAnalyzer.currentConditionDetail.N18") }}
              </p>
              <p class="text-neutral-900 fs-4 fw-semibold">
                {{ injectedNature?.get()?.kba.area_ha || "" }}
              </p>
            </div>
            <div
              class="position-absolute d-flex flex-row gap-2 align-items-center"
              style="bottom: 20px; left: 20px"
            >
              <div
                class="rounded-circle bg-green-darker"
                style="width: 24px; height: 24px"
              ></div>
              <p class="text-neutral-900 fs-7 fw-semibold">
                {{ injectedNature?.get()?.kba.kba_name || "" }}
              </p>
            </div>
          </div>
          <!-- <h4 class="text-green-darker">{{ nature12 }}</h4> -->
        </div>
      </div>
    </section>

    <section :class="isModal ? 'px-4' : ''">
      <div
        class="border border-2 border-neutral-300 rounded-3 p-4 d-flex flex-row justify-content-between gap-4"
      >
        <div class="">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentConditionDetail.N10") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-xs"
                >
                  {{ $t("information.N4") }}
                </div>
              </template>
            </Popper>
          </h6>

          <p class="fs-8 mb-3 text-left">
            <!-- {{
              $t("dataAnalyzer.currentConditionDetail.N11", {
                X1: injectedNature?.get()?.richness.endangered,
              })
            }} -->
            <!-- UNREGISTERED COPY -->
            <!-- The selected area is home to
            {{ injectedNature?.get()?.richness.species }} species of flora
            including {{ injectedNature?.get()?.richness.endangered }} species
            of endangered trees -->
          </p>

          <div
            class="d-flex flex-row align-items-center justify-content-evenly"
          >
            <!-- <div class="text-center">
              <p class="text-green-darker fs-1 fw-semibold">
                {{ injectedNature?.get()?.richness.species }}
              </p>
              <p class="fs-7 text-neutral-900 fw-medium">
                UNREGISTERED COPY
                Species of Flora
              </p>
            </div>
            <div class="h-100 bg-neutral-500 py-4" style="width: 2px"></div> -->
            <div class="text-center">
              <p class="text-green-darker fs-1 fw-semibold">
                {{ injectedNature?.get()?.richness.endangered }}
              </p>
              <!-- <p class="fs-7 text-neutral-900 fw-medium">
                UNREGISTERED COPY
                Species of Endangered Tree
              </p> -->
            </div>
          </div>
        </div>
        <div class="">
          <img
            src="~/assets/images/condition-detail/endangered-tree.png"
            alt="tree"
            class="h-100"
            style="width: 286px; height: auto"
          />
        </div>
      </div>
    </section>

    <!-- SECTION 3 -->
    <!-- <section :class="isModal ? 'px-4' : ''">
      <div class="row g-3">
        <div class="col-md-8">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentConditionDetail.N10") }}
            <Popper placement="bottom-end">
              <Icon
                name="ph:info"
                style="margin-bottom: 2px; height: 30px; width: 30px"
                class="pointer"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-md"
                >
                  {{ $t("information.N4") }}
                </div>
              </template>
            </Popper>
          </h6>
          <h3 class="ps-3 border-start border-4 border-green-darker">
            {{
              $t("dataAnalyzer.currentConditionDetail.N11", {
                X1: injectedNature?.get()?.richness.endangered,
              })
            }}
          </h3>
        </div>
        <div class="col-md-4 all-center">
          <img
            src="~/assets/images/project-management/nature-tree.png"
            alt="tree"
            class="w-100 max-w-3xs mx-auto"
          />
        </div>
      </div>
    </section> -->
  </div>

  <!-- SECTION 4 -->
  <!-- <section :class="isModal ? 'px-4' : ''">
    <div class="row py-6">
      <div class="col-4 pr-1">
        <img
          src="~/assets/images/data-analyzer/tiger-conservation.png"
          alt="tiger-conservation"
          class="w-100"
        />
      </div>
      <div class="col-8 gap-3 d-flex flex-column">
        <h5 class="text-neutral-800">
          {{ $t("dataAnalyzer.currentConditionDetail.N13") }}
          <Popper placement="bottom-end">
            <Icon
              name="ph:info"
              style="margin-bottom: 2px; height: 30px; width: 30px"
              class="pointer"
            />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-6-5 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.currentConditionDetail.N17") }}
              </div>
            </template>
          </Popper>
        </h5>
        <p class="text-neutral-800 fs-8 fw-regular">
          {{ nature14 }}
        </p>
        <div class="gap-1 d-flex flex-column">
          <p class="text-neutral-800 fs-8 fw-medium">
            {{ $t("dataAnalyzer.currentConditionDetail.N15") }}
          </p>
          <div class="d-flex flex-row gap-2 fs-10 fw-medium flex-wrap">
            <div
              v-for="category in TIGER_CONSERVATION_CATEGORY"
              :key="'tiger-category-' + category"
              class="py-2 pl-3 rounded-pill d-flex flex-row gap-1"
              :class="
                injectedNature
                  ?.get()
                  ?.tcl?.items?.some((item) => item.tcl_areas === category.key)
                  ? 'bg-green-primary text-white  pr-2'
                  : 'bg-neutral-200 text-neutral-500  pr-3'
              "
            >
              {{ category.text }}
              <Icon
                v-if="
                  injectedNature
                    ?.get()
                    ?.tcl?.items?.some(
                      (item) => item.tcl_areas === category.key,
                    )
                "
                class="text-white"
                name="prime:check-circle"
                size="15px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section> -->
</template>

<style lang="scss" scoped>
.bg-section {
  background: url("assets/images/condition-detail/bg-nature.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  height: 1400px;
}

.bg-item {
  background: linear-gradient(
    102.04deg,
    #ffffff 0%,
    rgba(255, 255, 255, 0.14) 116.69%
  );
  backdrop-filter: blur(17.5px);
}
</style>
