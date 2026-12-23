<script lang="ts">
import axios, { AxiosResponse } from "axios";
import Map from "ol/Map";
import { Feature, View } from "ol";
import { OverviewMap } from "ol/control";
import { MultiPolygon, Polygon } from "ol/geom";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import { OSM } from "ol/source";
import VectorSource from "ol/source/Vector";
import { fromLonLat } from "ol/proj";
import { Coordinate } from "ol/coordinate";
import { IProjectDetail } from "./models";
import { useAuthStore } from "~/store/auth";
import SiteInformationImg from "~/assets/images/project-management/site-infromation.png";
import { styles } from "~/components/map/utils/draw-polygon-styles";
import {
  interventionTypeProvider,
  newPolygonProvider,
  TInterventionTypeArr,
  TPolygonProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  setup() {
    const route = useRoute();
    const router = useRouter();
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    if (!auth.getData().isLoggedIn) {
      router.push("/project-management");
    }

    const injectedInterventionTypeArr = inject<TInterventionTypeArr>(
      interventionTypeProvider,
    );

    const setInterventionType = inject("setInterventionType") as (
      val: ("Avoided Deforestation" | "Ecosystem Restoration")[],
    ) => void;

    const injectedPolygon = inject<TPolygonProvider>(newPolygonProvider);

    return {
      sessionId: route.params.id as string,
      SiteInformationImg,
      apiUrl: config.public.apiUrl,
      auth,
      injectedInterventionTypeArr,
      setInterventionType,
      injectedPolygon,
    };
  },
  data() {
    return {
      isLoading: true,
      errMsg: undefined as string | undefined,
      data: undefined as IProjectDetail | undefined,
      map: undefined as Map | undefined,
      csvLoading: false,
    };
  },
  methods: {
    getData() {
      this.isLoading = true;
      this.errMsg = undefined;

      const data = {
        project_id: this.sessionId,
      };
      axios
        .get(`${this.apiUrl}/projects?${new URLSearchParams(data).toString()}`)
        .then((res: AxiosResponse<IProjectDetail>) => {
          this.data = res.data;

          if (res.data.result.polygon.type === "MultiPolygon") {
            const resPolygon = res.data.result.polygon
              .coordinates as Coordinate[][][];
            const polygon = new MultiPolygon(resPolygon).transform(
              "EPSG:4326",
              "EPSG:3857",
            ) as Polygon;
            const polygonFeature = new Feature<MultiPolygon>(polygon);
            const vectorLayer = new VectorLayer({
              source: new VectorSource<MultiPolygon>({
                features: [polygonFeature],
              }),
              style: styles(2),
            });
            vectorLayer.setZIndex(Infinity);
            vectorLayer.set("name", ADDED_VECTOR_LAYER);

            this.$data.map?.addLayer(vectorLayer);
            this.$data.map?.getView().fit(polygon.getExtent(), {
              maxZoom: 10,
            });

            this.injectedPolygon?.set(polygon);

            this.setInterventionType(res.data.result.intervention_type);
          } else {
            const resPolygon = res.data.result.polygon
              .coordinates as Coordinate[][];
            const polygon = new Polygon(resPolygon).transform(
              "EPSG:4326",
              "EPSG:3857",
            ) as Polygon;
            const polygonFeature = new Feature<Polygon>(polygon);
            const vectorLayer = new VectorLayer({
              source: new VectorSource<Polygon>({
                features: [polygonFeature],
              }),
              style: styles(2),
            });
            vectorLayer.setZIndex(Infinity);
            vectorLayer.set("name", ADDED_VECTOR_LAYER);

            this.$data.map?.addLayer(vectorLayer);
            this.$data.map?.getView().fit(polygon.getExtent(), {
              maxZoom: 10,
            });

            this.injectedPolygon?.set(polygon);

            this.setInterventionType(res.data.result.intervention_type);
          }
        })
        .catch((err) => (this.errMsg = err.message))
        .finally(() => (this.isLoading = false));
    },
    exportAsCSV() {
      this.$data.csvLoading = true;

      const reqData = {
        session_id: this.sessionId,
      };

      axios
        .get(
          `${this.apiUrl}/documents/csv?${new URLSearchParams(reqData).toString()}`,
          {
            headers: {
              "Content-Type": "text/csv",
            },
          },
        )
        .then((res: AxiosResponse) => {
          console.log("resss", res);

          const anchor = document.createElement("a");
          anchor.href =
            "data:text/csv;charset=utf-8," + encodeURIComponent(res.data);
          anchor.target = "_blank";
          anchor.download = `${this.$data.data?.result.project_name}.csv`;
          anchor.click();
        })
        .catch((err) => alert(err.message))
        .finally(() => (this.$data.csvLoading = false));
    },
  },
  mounted() {
    const overviewMap = new OverviewMap({
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      collapsed: false,
      collapsible: false,
      className: "ol-overviewmap ol-custom-overviewmap",
      view: new View({
        maxZoom: 1,
      }),
    });

    const map = new Map({
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        zoom: 5,
        center: fromLonLat([115, 6]),
        constrainResolution: false,
      }),
      target: "project-management-detail-map",
      controls: [overviewMap],
      interactions: [],
    });

    this.$data.map = map;

    this.getData();
  },
});
</script>

<template>
  <section>
    <div class="all-center" :class="isLoading ? '' : 'd-none'">
      <div class="spinner-border text-green-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <div
      :class="!isLoading && errMsg ? '' : 'd-none'"
      class="all-center flex-column fs-1 text-green-primary"
    >
      <NbsIconMapRefresh role="button" @click="getData" />
      <div class="fs-9 text-danger">{{ errMsg }}</div>
    </div>
    <div :class="!isLoading && !errMsg ? '' : 'd-none'">
      <div class="text-green-darker row g-3">
        <!-- LEFT SIDE -->
        <section class="col-lg-7">
          <div
            class="bg-white rounded-3 shadow-sm border border-neutral-400 p-3 h-100"
          >
            <div class="row g-3 align-items-center">
              <div class="col-lg-4 col-sm-3 position-relative">
                <div
                  id="project-management-detail-map"
                  class="overflow-hidden w-100"
                ></div>
                <div class="custom-overlay-box"></div>
              </div>
              <div class="col-lg-8 col-sm-9">
                <div class="row mb-3">
                  <div class="col-12">
                    <p class="fs-9 text-neutral-600 mb-1">
                      {{ $t("projectManagement.landing.PM4") }}
                    </p>
                    <h6 class="fs-8">{{ data?.result.project_name }}</h6>
                  </div>
                </div>
                <div class="row mb-3">
                  <div class="col-4">
                    <p class="fs-9 text-neutral-600 mb-1">
                      {{ $t("projectManagement.landing.PM6") }}
                    </p>
                    <h6 class="fs-8">{{ data?.result.project_area }}</h6>
                  </div>
                  <div class="col-4">
                    <p class="fs-9 text-neutral-600 mb-1">
                      {{ $t("projectManagement.landing.PM5") }}
                    </p>
                    <h6 class="fs-8">{{ data?.result.area_of_interest }}</h6>
                  </div>
                  <div class="col-4">
                    <p class="fs-9 text-neutral-600 mb-1">
                      {{ $t("projectManagement.detail.H2") }}
                    </p>
                    <h6 class="fs-8">{{ data?.result.project_duration }}</h6>
                  </div>
                </div>
                <div class="row g-3">
                  <div class="col-6">
                    <p class="fs-9 text-neutral-600 mb-1">
                      {{ $t("projectManagement.detail.H3") }}
                    </p>
                    <h6
                      v-for="intervention in data?.result.intervention_type"
                      :key="intervention"
                      class="fs-10"
                    >
                      <Icon
                        name="material-symbols-light:check-circle"
                        style="margin-bottom: 1px"
                      />
                      {{ intervention }}
                    </h6>
                  </div>
                  <div class="col-6">
                    <div
                      class="d-flex flex-column justify-content-center h-100"
                    >
                      <button
                        class="btn btn-green-primary btn-sm w-100 rounded-pill fs-9"
                        @click="() => exportAsCSV()"
                      >
                        Export Project Data
                      </button>
                      <!-- hidden for now: re-enable by removing v-if="false" -->
                      <button
                        v-if="false"
                        class="btn btn-green-primary btn-sm w-100 rounded-pill fs-9 mt-2"
                        data-bs-toggle="modal"
                        data-bs-target="#sendIncubatorModal"
                      >
                        Send to Incubator
                        <Icon name="tabler:send" class="fs-8" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- RIGHT SIDE -->
        <section class="col-lg-5">
          <div
            class="bg-white rounded-3 shadow-sm border border-neutral-400 p-3 h-100"
          >
            <ProjectManagementDetail :table-max-height="150" />
          </div>
        </section>
      </div>
    </div>
    <ProjectManagementDetailSendIncubatorModal :project-id="sessionId" />
  </section>
</template>

<style lang="scss">
#project-management-detail-map {
  height: 200px;

  .ol-overviewmap-box {
    display: none;
  }
  .ol-overviewmap-map {
    height: 50px;
    width: 50px;
    padding: 2px;
    border: 0;
    border-radius: 5px;
  }
  .ol-overviewmap {
    background-color: white;
    border-radius: 5px;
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
  top: 30px;
  left: 38px;
  width: 10px;
  height: 10px;
  background-color: rgba(255, 255, 255, 0.7);
  border: 0.5px solid rgba(0, 0, 0, 0.3);
}
</style>
