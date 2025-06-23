<script lang="ts">
import axios, { AxiosResponse } from "axios";
import VectorSource from "ol/source/Vector";
import VectorLayer from "ol/layer/Vector";
import Polygon from "ol/geom/Polygon";
import { getVectorContext } from "ol/render";
import { Fill, Style } from "ol/style";
import { MultiPolygon } from "ol/geom";
import { Feature } from "ol";
import { Coordinate } from "ol/coordinate";
import { styles } from "../../utils/draw-polygon-styles";
import {
  currentLayerProvider,
  mapProvider,
  polygonProvider,
  stageProvider,
  TCurrentLayerProvider,
  TMapProvider,
  TPolygonProvider,
  TStageProvider,
  TVectorLayerProvider,
  vectorLayerProvider,
} from "~/components/map/provider";
import { MapUploadResDto } from "~/components/map/data-analyzer/1-initial-page";
import { useAuthStore } from "~/store/auth";

const style = new Style({
  // fill: new Fill({
  //   color: "rgba(255,255,255,0.4)",
  // }),
  fill: new Fill({
    color: "black",
  }),
});

export default defineNuxtComponent({
  setup() {
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);
    const injectedCurrentLayer =
      inject<TCurrentLayerProvider>(currentLayerProvider);
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    return {
      injectedPolygon,
      injectedMap,
      injectedStage,
      injectedVectorLayer,
      injectedCurrentLayer,
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      isLoading: false,
      errMsg: null as string | null,
    };
  },
  methods: {
    onInputShp(event: Event) {
      const target = event.target as HTMLInputElement;
      const files = target?.files;
      const map = this.injectedMap?.get();
      const sessionId = this.auth.sessionId ?? "";

      if (map && files && files.length && files[0]) {
        this.errMsg = null;
        this.isLoading = true;

        const body = new FormData();
        body.append("file", files[0]);
        body.append("session_id", sessionId);

        axios
          .post(`${this.apiUrl}/geos/map/upload`, body, {
            headers: { "Content-Type": "multipart/form-data" },
          })
          .then((res: AxiosResponse<MapUploadResDto>) => {
            if (res.data.selected_polygon.session_id) {
              this.auth.$patch({
                sessionId: res.data.selected_polygon.session_id,
              });
            }
            const resPolygon = res.data.selected_polygon;
            delete resPolygon.session_id;

            if (!resPolygon.features.length || !resPolygon.features[0]) {
              throw new Error(
                "Invalid polygon, Cannot find first index feature",
              );
            }

            if (resPolygon.features[0].geometry.type === "MultiPolygon") {
              const coordinates = resPolygon.features[0].geometry
                .coordinates as Coordinate[][][];
              const tempPolygon = new MultiPolygon(coordinates).transform(
                "EPSG:4326",
                "EPSG:3857",
              ) as Polygon;
              const polygonFeature = new Feature<MultiPolygon>(tempPolygon);
              const vectorSource = new VectorSource<MultiPolygon>({
                features: [polygonFeature],
              });
              const vectorLayer = new VectorLayer({
                source: vectorSource,
                style: styles(3),
              });

              vectorLayer.set("name", ADDED_VECTOR_LAYER);
              vectorLayer.setZIndex(Infinity);
              this.injectedVectorLayer?.set(vectorLayer);
              map.addLayer(vectorLayer);

              const extent = vectorSource.getExtent();
              if (extent) {
                const view = map.getView();
                view?.fit(extent, {
                  padding: [150, 150, 150, 150],
                  maxZoom: 9,
                });
              }

              const currentLayer = this.injectedCurrentLayer?.get();
              const items = currentLayer?.items;

              items?.forEach((item) => {
                if (item?.legend) item.legend.filterToPolygon = false;
              });

              map.getAllLayers().forEach((layer) => {
                if (!layer.getClassName().includes("filterable")) return;

                layer.set("filtered", false);

                layer.on("postrender", function (e) {
                  const properties = layer.getProperties();
                  if (properties?.filtered && properties?.filtered === true) {
                    const vectorContext = getVectorContext(e);
                    const context = e.context;
                    if (
                      context instanceof CanvasRenderingContext2D &&
                      vectorLayer
                    ) {
                      context.globalCompositeOperation = "destination-in";

                      vectorLayer
                        ?.getSource()
                        ?.forEachFeature(function (feature) {
                          vectorContext.drawFeature(feature, style);
                        });
                      context.globalCompositeOperation = "source-over";
                    }
                  }
                });
              });

              this.injectedPolygon?.set(tempPolygon);

              return;
            }

            const coordinates = resPolygon.features[0].geometry
              .coordinates as Coordinate[][];
            const tempPolygon = new Polygon(coordinates).transform(
              "EPSG:4326",
              "EPSG:3857",
            ) as Polygon;
            const polygonFeature = new Feature<Polygon>(tempPolygon);
            const vectorSource = new VectorSource<Polygon>({
              features: [polygonFeature],
            });
            const vectorLayer = new VectorLayer({
              source: vectorSource,
              style: styles(3),
            });

            vectorLayer.set("name", ADDED_VECTOR_LAYER);
            vectorLayer.setZIndex(Infinity);
            this.injectedVectorLayer?.set(vectorLayer);
            map.addLayer(vectorLayer);

            const extent = vectorSource.getExtent();
            if (extent) {
              const view = map.getView();
              view?.fit(extent, {
                padding: [150, 150, 150, 150],
                maxZoom: 9,
              });
            }

            const currentLayer = this.injectedCurrentLayer?.get();
            const items = currentLayer?.items;

            items?.forEach((item) => {
              if (item?.legend) item.legend.filterToPolygon = false;
            });

            map.getAllLayers().forEach((layer) => {
              if (!layer.getClassName().includes("filterable")) return;

              layer.set("filtered", false);

              layer.on("postrender", function (e) {
                const properties = layer.getProperties();
                if (properties?.filtered && properties?.filtered === true) {
                  const vectorContext = getVectorContext(e);
                  const context = e.context;
                  if (
                    context instanceof CanvasRenderingContext2D &&
                    vectorLayer
                  ) {
                    context.globalCompositeOperation = "destination-in";

                    vectorLayer
                      ?.getSource()
                      ?.forEachFeature(function (feature) {
                        vectorContext.drawFeature(feature, style);
                      });
                    context.globalCompositeOperation = "source-over";
                  }
                }
              });
            });
            this.injectedPolygon?.set(tempPolygon);
          })
          .catch((e) => {
            this.errMsg = e.message;
          })
          .finally(() => (this.isLoading = false));
      }
    },
  },
});
</script>

<template>
  <div v-if="isLoading" class="all-center flex-column gap-3">
    <div
      class="spinner-border m-2 text-green-secondary"
      style="height: 3.5rem; width: 3.5rem"
      role="status"
    >
      <span class="visually-hidden">Loading...</span>
    </div>
    <h6 class="fs-7">{{ $t("dataAnalyzer.analyzing.A1") }}</h6>
  </div>
  <div
    v-else
    class="bg-green-lighter border-dashed border-green-primary rounded-3 py-2 px-3"
  >
    <div class="d-flex gap-3 align-items-center mb-3">
      <NbsIconMapUploadShp class="upload-shp-icon" filled />
      <div class="flex-1 mb-1">
        <p class="fs-6 fw-bold mb-1">{{ $t("dataAnalyzer.uploadShp.US1") }}</p>
        <p class="fs-9 text-neutral-600">
          {{ $t("dataAnalyzer.uploadShp.US2") }}
        </p>
      </div>
    </div>
    <div
      v-if="errMsg"
      class="bg-error-100 rounded-3 p-3 all-center flex-column text-center"
    >
      <NbsIconMapTriangleWarning filled class="fs-2 mb-3 text-error-500" />
      <h6 class="text-error-400">Ouch</h6>
      <p class="fs-9 mb-3 fw-light text-error-300">{{ errMsg }}</p>
    </div>
    <label
      for="files"
      class="pointer btn btn-sm btn-green-primary rounded-pill w-100"
      :class="!!injectedPolygon?.get() ? 'disabled' : ''"
    >
      {{ $t("dataAnalyzer.uploadShp.US3") }}
    </label>
    <input
      id="files"
      type="file"
      class="d-none"
      accept=".zip,.kmz,.kml"
      :multiple="false"
      :disabled="!!injectedPolygon?.get()"
      @change="onInputShp"
    />
  </div>
</template>

<style lang="scss" scoped>
.upload-shp-icon {
  height: 74px;
  width: 64px;
}
::file-selector-button {
  display: none;
}
</style>
