<script lang="ts">
import Highcharts from "highcharts";
import { Feature, Map, View } from "ol";
import TileLayer from "ol/layer/Tile";
import { OSM } from "ol/source";
import VectorLayer from "ol/layer/Vector";
import { Polygon } from "ol/geom";
import { Fill, Stroke, Style } from "ol/style";
import { fromLonLat } from "ol/proj";

import VectorSource from "ol/source/Vector";
import { initLandFeaturesChart } from "~/components/map/benefit-detail-modal/land-features-chart";
import {
  benefitProvider,
  newPolygonProvider,
  polygonProvider,
  TBenefitProvider,
  TPolygonProvider,
  TVectorLayerProvider,
  vectorLayerProvider,
} from "~/components/map/provider";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup(props) {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);

    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);

    const injectedPolygon = props.isModal
      ? inject<TPolygonProvider>(polygonProvider)
      : inject<TPolygonProvider>(newPolygonProvider);
    return {
      injectedBenefit,
      injectedVectorLayer,
      injectedPolygon,
    };
  },
  data() {
    return {
      detailMap: null as Map | null,
      landFeaturesChart: null as Highcharts.Chart | null,
    };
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

    const newMap = new Map({
      layers: [baseMapOSM, vl],
      target: "detail-map-target-benefit",
      controls: [],
      interactions: [],
      view: new View({
        center: fromLonLat([115, 6]),
        zoom: 5,
        constrainResolution: false,
      }),
    });

    this.$data.detailMap = newMap;

    if (this.computedInjected && !this.$data.landFeaturesChart) {
      const eligibilityArea =
        this.injectedBenefit?.get()?.site_information.land_features;

      this.$data.landFeaturesChart = initLandFeaturesChart({
        total: {
          desc: this.$t("dataAnalyzer.benefit.SI2"),
          value: Number(eligibilityArea?.non_eligible_project_area_pct ?? 0),
        },
        avoidanceDeforestation: {
          desc: this.$t("dataAnalyzer.benefit.SI3"),
          value: Number(eligibilityArea?.eligible_avdef_pct ?? 0),
        },
        ecosystemRestoration: {
          desc: this.$t("dataAnalyzer.benefit.SI4"),
          value: Number(
            eligibilityArea?.eligible_ecosystem_restoration_pct ?? 0,
          ),
        },
        totalArea: String(eligibilityArea?.total_aoi_area_ha ?? 0),
      });
    }

    this.initiateMap(this.injectedPolygon?.get() || undefined);
  },
  unmounted() {
    this.$data.landFeaturesChart?.destroy();
  },
  computed: {
    benefitData() {
      const eligibilityArea =
        this.injectedBenefit?.get()?.site_information.land_features;
      const result = {
        avoidanceDeforestation: eligibilityArea?.eligible_avdef_ha ?? "0",
        avoidanceDeforestationPct: eligibilityArea?.eligible_avdef_pct ?? "0",
        ecosystemRestoration:
          eligibilityArea?.eligible_ecosystem_restoration_ha ?? "0",
        ecosystemRestorationPct:
          eligibilityArea?.eligible_ecosystem_restoration_pct ?? "0",
      };
      const total = eligibilityArea?.total_aoi_area_ha ?? 0;
      return { ...result, total };
    },
    computedInjected() {
      return this.injectedBenefit?.get();
    },
    mapPolygon(): Polygon {
      return this.injectedPolygon?.get() as Polygon;
    },
  },
  watch: {
    computedInjected(benefit: BenefitDto) {
      if (benefit && !this.$data.landFeaturesChart) {
        const eligibilityArea =
          this.injectedBenefit?.get()?.site_information.land_features;

        this.$data.landFeaturesChart = initLandFeaturesChart({
          total: {
            desc: this.$t("dataAnalyzer.benefit.SI2"),
            value: Number(eligibilityArea?.non_eligible_project_area_pct ?? 0),
          },
          avoidanceDeforestation: {
            desc: this.$t("dataAnalyzer.benefit.SI3"),
            value: Number(eligibilityArea?.eligible_avdef_pct ?? 0),
          },
          ecosystemRestoration: {
            desc: this.$t("dataAnalyzer.benefit.SI4"),
            value: Number(
              eligibilityArea?.eligible_ecosystem_restoration_pct ?? 0,
            ),
          },
          totalArea: String(eligibilityArea?.total_aoi_area_ha ?? 0),
        });
      }
    },
    mapPolygon(polygon: Polygon | undefined) {
      this.initiateMap(polygon);
    },
  },
  methods: {
    initiateMap(polygon: Polygon | undefined) {
      if (polygon && !!polygon.getArea()) {
        // remove old polygon from map
        this.$data.detailMap?.getAllLayers().forEach((layer) => {
          if (layer.get("name") === ADDED_VECTOR_LAYER) {
            this.$data.detailMap?.removeLayer(layer);
          }
        });
        const polygonFeature = new Feature<Polygon>(polygon);
        const vectorLayer = new VectorLayer({
          source: new VectorSource<Polygon>({
            features: [polygonFeature],
          }),
        });
        vectorLayer.setZIndex(Infinity);
        vectorLayer.set("name", ADDED_VECTOR_LAYER);
        // add polygon to map
        this.$data.detailMap?.addLayer(vectorLayer);
        // zoom to polygon
        this.$data?.detailMap?.getView().fit(polygon.getExtent(), {
          maxZoom: 10,
        });
      }
    },
  },
});
</script>

<template>
  <section id="benefitSiteInformationDetail">
    <!-- :class="isModal ? 'px-md-4 px-3 py-5' : ''" -->
    <!-- <div :class="isModal ? '' : 'd-none'">
      <h5 class="fw-bold text-neutral-900 text-center">
        {{ $t("dataAnalyzer.currentCondition.SI1") }}
      </h5>
      <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
    </div> -->
    <div
      class="d-flex flex-row gap-3 border border-3 border-neutral-200 p-4 rounded-3 mt-2"
    >
      <div class="">
        <div
          id="detail-map-target-benefit"
          class="rounded-3 overflow-hidden shadow"
          style="height: 180px; width: 180px"
        ></div>
      </div>
      <div class="d-flex gap-3 h-100 align-items-center">
        <div class="d-flex flex-column justify-content-center mb-sm-0 mb-3">
          <div class="all-center">
            <div
              id="initLandFeaturesChartDetail"
              style="height: 207px; width: 207px"
            ></div>
          </div>
        </div>
        <div class="d-flex flex-column gap-3">
          <div class="">
            <h6 class="fs-6-5 mb-2">
              {{ $t("dataAnalyzer.benefitDetail.SI1") }}
              <Popper placement="bottom-end">
                <Icon
                  name="ph:info"
                  style="margin-bottom: 2px; width: 30px; height: 30px"
                  class="pointer"
                />
                <template #content>
                  <div
                    class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-xs"
                  >
                    {{ $t("dataAnalyzer.benefitDetail.SI3") }}
                  </div>
                </template>
              </Popper>
            </h6>
            <p class="fs-8 mb-2 text-green-darker">
              {{
                $t("dataAnalyzer.benefitDetail.SI2", {
                  X1: benefitData.total,
                  X2: benefitData.avoidanceDeforestation,
                  X3: benefitData.avoidanceDeforestationPct,
                  X4: benefitData.ecosystemRestoration,
                  X5: benefitData.ecosystemRestorationPct,
                })
              }}
            </p>
          </div>
          <div class="d-flex flex-column gap-2">
            <div class="d-flex gap-2 align-items-center fs-9">
              <div
                style="
                  height: 16px;
                  width: 16px;
                  background-color: rgba(159, 160, 163, 1);
                  margin-bottom: 1px;
                "
                class="rounded-2 shadow-sm"
              ></div>
              <div class="flex-1">{{ $t("dataAnalyzer.benefit.SI2") }}</div>
            </div>
            <div class="d-flex gap-2 align-items-center fs-9">
              <div
                style="height: 16px; width: 16px; margin-bottom: 1px"
                class="rounded-2 bg-green-darker shadow-sm"
              ></div>
              <div class="flex-1">{{ $t("dataAnalyzer.benefit.SI3") }}</div>
            </div>
            <div class="d-flex gap-2 align-items-center fs-9">
              <div
                style="height: 16px; width: 16px; margin-bottom: 1px"
                class="rounded-2 bg-green-primary shadow-sm"
              ></div>
              <div class="flex-1">{{ $t("dataAnalyzer.benefit.SI4") }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
#benefitSiteInformationDetail .ol-overviewmap-map {
  width: 75px;
  height: 75px;
  margin: 15px;
  border-radius: 3.61px;
  border: 1.805px solid #fff;
  background:
    linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%),
    url(<path-to-image>),
    lightgray 50% / cover no-repeat;
  box-shadow: 0 3.61003px 3.61003px 0 rgba(0, 0, 0, 0.25);
}

#benefitSiteInformationDetail .ol-overviewmap-box {
  border: 1px solid rgba(0, 0, 0, 0.67);
  background-color: #efefef;
  opacity: 0.67;
}

#benefitSiteInformationDetail .ol-overviewmap button {
  display: none;
}

#benefitSiteInformationDetail .ol-overviewmap {
  top: 0.5em;
  bottom: unset;
}
</style>
