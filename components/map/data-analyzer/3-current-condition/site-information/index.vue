<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import TileLayer from "ol/layer/Tile";
import { ImageWMS, OSM } from "ol/source";
import { Feature, Map, View } from "ol";
import { OverviewMap } from "ol/control";
import { MultiPolygon, Polygon } from "ol/geom";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import ImageLayer from "ol/layer/Image";
import { getVectorContext } from "ol/render";
import { Fill, Style } from "ol/style";
import type {
  SiteInformationDto,
  SiteInformationResDto,
} from "~/components/map/data-analyzer/3-current-condition/site-information/index";
import {
  polygonProvider,
  siteInformationProvider,
  TPolygonProvider,
  TVectorLayerProvider,
  type TSiteInformationProvider,
  vectorLayerProvider,
} from "~/components/map/provider";
import LandCoverIcon from "~/components/map/data-analyzer/3-current-condition/site-information/land-cover-icon.vue";
import { useAuthStore } from "~/store/auth";
import { styles } from "~/components/map/utils/draw-polygon-styles";

const style = new Style({
  fill: new Fill({
    color: "rgba(255,255,255,0.4)",
  }),
});

export default defineNuxtComponent({
  components: { LandCoverIcon },
  setup() {
    const config = useRuntimeConfig();
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);

    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedSiteInformation,
      injectedPolygon,
      injectedVectorLayer,
      auth,
    };
  },
  data() {
    return {
      data: null as SiteInformationDto | null,
      map: null as Map | null,
      deforestMap: null as Map | null,
    };
  },
  methods: {
    getData() {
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
  },
  computed: {
    projectArea() {
      return (
        this.data?.administrative_boundaries.project_area.toLocaleString(
          "en",
        ) ?? 0
      );
    },
    deforestationRiskType() {
      const riskType =
        this.$data.data?.deforestation_risk.risk_type?.toLowerCase() ?? "";
      if (riskType.includes("low"))
        return this.$t("dataAnalyzer.currentCondition.SI19");
      if (riskType.includes("med"))
        return this.$t("dataAnalyzer.currentCondition.SI20");
      if (riskType.includes("high"))
        return this.$t("dataAnalyzer.currentCondition.SI21");
      return "-";
    },
  },
  mounted() {
    const polygon = this.injectedPolygon?.get();
    if (polygon) {
      let polygonFeature: Feature<Polygon | MultiPolygon>;
      let vectorLayer: VectorLayer<VectorSource<Polygon | MultiPolygon>>;

      if (polygon?.getType() === "MultiPolygon") {
        polygonFeature = new Feature<MultiPolygon>(polygon);
        vectorLayer = new VectorLayer({
          source: new VectorSource<MultiPolygon>({
            features: [polygonFeature as Feature<MultiPolygon>],
          }),
          style: styles(2),
        });
        // } else if (polygon?.getType() === "Polygon") {
      } else {
        polygonFeature = new Feature<Polygon>(polygon);
        vectorLayer = new VectorLayer({
          source: new VectorSource<Polygon>({
            features: [polygonFeature as Feature<Polygon>],
          }),
          style: styles(2),
        });
      }

      vectorLayer?.setZIndex(Infinity);
      vectorLayer?.set("name", ADDED_VECTOR_LAYER);

      const overviewMap = new OverviewMap({
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
        ],
        collapsed: false,
        collapsible: false,
        className: "ol-overviewmap ol-custom-overviewmap",
      });

      const map = new Map({
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
        ],
        target: "current-condition-site-information-map",
        view: new View({}),
        controls: [overviewMap],
        interactions: [],
      });

      const deforestationSource = new ImageWMS({
        url: "https://gis.scenecoalition.org/geoserver/nbs/wms",
        params: {
          LAYERS: "nbs:historical_deforestation",
          VERSION: "1.3",
          FORMAT: "image/png",
        },
        serverType: "geoserver",
      });

      const imgLayer = new ImageLayer({ source: deforestationSource });

      vectorLayer?.getSource()?.on("addfeature", function () {
        imgLayer.setExtent(vectorLayer?.getSource()?.getExtent());
      });

      imgLayer.on("postrender", function (e) {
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

      const deforestMap = new Map({
        layers: [
          new TileLayer({
            source: new OSM(),
            className: "deforesmap-osm",
          }),
          imgLayer,
        ],
        target: "current-condition-site-information-deforest-map",
        view: new View({}),
        controls: [],
        interactions: [],
      });

      // adding layer of polygon into map
      if (vectorLayer) {
        map.addLayer(vectorLayer);
        deforestMap.addLayer(vectorLayer);
      }
      map?.getView().fit(polygon.getExtent(), {
        maxZoom: 12,
      });
      overviewMap
        ?.getOverviewMap()
        .getView()
        .fit(polygon.getExtent(), { maxZoom: 1 });
      deforestMap?.getView().fit(polygon.getExtent(), {
        maxZoom: 12,
      });

      this.$data.map = map;
      this.$data.deforestMap = deforestMap;
    }
  },
});
</script>

<template>
  <section id="current-condition-site-information">
    <ApiHandler :api-callback="getData">
      <div class="row gx-3 mb-3">
        <div class="col-7 position-relative">
          <div
            id="current-condition-site-information-map"
            class="rounded overflow-hidden h-100 w-100 current-condition-site-information-map"
          ></div>

          <div class="custom-overlay-box"></div>

          <div
            class="position-absolute bottom-0 ml-2 mb-2 bg-white bg-opacity-75 p-1 rounded-3"
          >
            <div class="fs-10 text-neutral-700 fw-semibold lh-145">
              {{ $t("dataAnalyzer.currentCondition.SI5") }}
            </div>
            <div class="fs-9 fw-medium text-black lh-145">
              {{ projectArea }} ha
            </div>
          </div>
        </div>
        <div class="col-5">
          <div class="rounded-3 bg-neutral-100 p-3 mb-3">
            <div class="fs-10 fw-semibold lh-145 text-neutral-700 mb-2">
              {{ $t("dataAnalyzer.currentCondition.SI2") }}
            </div>
            <div class="fs-10 fw-regular lh-145 text-neutral-700">
              {{ $t("dataAnalyzer.currentCondition.SI3") }}:
            </div>
            <div class="fs-9 fw-medium lh-145 mb-2">
              {{ data?.administrative_boundaries.province ?? "-" }}
            </div>
            <div class="fs-10 fw-regular lh-145 text-neutral-700">
              {{ $t("dataAnalyzer.currentCondition.SI4") }}:
            </div>
            <div class="fs-9 fw-medium lh-145">
              {{ data?.administrative_boundaries.country ?? "-" }}
            </div>
          </div>
          <div class="rounded-3 bg-neutral-100">
            <img
              src="@/assets/images/data-analyzer/elevation-level.png"
              alt="elevation-level"
              class="w-100"
            />
            <div class="p-3">
              <div class="fs-10 fw-semibold lh-145 text-neutral-700">
                {{ $t("dataAnalyzer.currentCondition.SI6") }}
              </div>
              <div class="fs-9 fw-medium lh-145">
                {{ data?.elevation.number_of }}&nbsp;
                {{ $t("dataAnalyzer.currentCondition.SI7") }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="rounded-3 bg-neutral-700 p-3 text-white mb-3">
        <div class="fs-10 fw-semibold lh-145 text-neutral-200 mb-2">
          {{ $t("dataAnalyzer.currentCondition.SI8") }}
        </div>
        <div class="d-flex gap-3 align-items-center">
          <div
            v-for="(landCover, i) in data?.land_cover"
            :key="landCover.lc_class"
          >
            <div v-if="i < 3" style="width: 90px" class="text-center">
              <div
                class="fs-9 fw-medium cut-text"
                :title="renderLandCoverTitle(landCover.lc_class)"
              >
                {{ renderLandCoverTitle(landCover.lc_class) }}
              </div>
              <LandCoverIcon :icon-type="landCover.lc_class" class="my-2" />
              <div class="fs-10 lh-145">{{ landCover.area_ha }} Ha</div>
              <div class="fs-10 lh-145">{{ `(${landCover.area_pct}%)` }}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="row gx-3">
        <div class="col-6">
          <div class="rounded-3 border px-3 py-2 h-100">
            <p class="text-neutral-700 fs-8 mb-1 fw-semibold text-center">
              {{ $t("dataAnalyzer.currentCondition.SI17") }}
            </p>
            <div
              id="current-condition-site-information-deforest-map"
              class="overflow-hidden h-75 w-100"
            ></div>
          </div>
        </div>
        <div class="col-6">
          <div class="rounded-3 bg-black text-white p-3 mb-3">
            <div class="fs-9 fw-semibold lh-145 text-neutral-100 mb-1">
              {{ $t("dataAnalyzer.currentCondition.SI18") }}
            </div>
            <div class="fs-9 fw-bold lh-145">
              {{ deforestationRiskType }}
            </div>
          </div>
          <div class="rounded-3 bg-neutral-100 p-3">
            <div class="fs-10 fw-semibold lh-145 text-neutral-900 mb-2">
              {{ $t("dataAnalyzer.currentCondition.SI22") }}
            </div>
            <ol type="1" class="fs-9 fw-medium lh-145 text m-0 ps-3">
              <li
                v-for="driver in data?.driver_of_deforestation.driver_list"
                :key="driver.driver"
              >
                {{ renderDriverOfDeforestationTitle(driver.driver) }}
              </li>
            </ol>
          </div>
        </div>
      </div>
    </ApiHandler>
  </section>
</template>

<style lang="scss">
#current-condition-site-information-map {
  .ol-overviewmap-box {
    display: none;
  }
  .ol-overviewmap-map {
    height: 80px;
    width: 80px;
    padding: 5px;
    border: 0;
    border-radius: 10px;
  }
  .ol-overviewmap {
    background-color: white;
    border-radius: 10px;
    bottom: unset;
    left: 10px;
    top: 10px;
    box-shadow: 0 3px 3px 0 rgba(0, 0, 0, 0.25);
  }
}
</style>

<style lang="scss" scoped>
.custom-overlay-box {
  position: absolute;
  top: 41px;
  left: 51px;
  width: 14px;
  height: 18px;
  background-color: rgba(255, 255, 255, 0.7);
  border: 0.5px solid rgba(0, 0, 0, 0.3);
}
</style>
