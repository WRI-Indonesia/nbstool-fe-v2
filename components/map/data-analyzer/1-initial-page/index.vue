<script lang="ts">
import { Draw } from "ol/interaction";
import VectorSource from "ol/source/Vector";
import { Geometry } from "ol/geom";
import { Feature } from "ol";
import { getVectorContext } from "ol/render";
import Polygon from "ol/geom/Polygon";
import { Fill, Style } from "ol/style";
import { PropType } from "vue";
// import { styles } from "../../utils/draw-polygon-styles";
import { styles } from "../../utils/draw-polygon-styles";
import { ADDED_VECTOR_LAYER } from "~/utils/const";
import {
  mapProvider,
  stageProvider,
  vectorLayerProvider,
  drawInteractionProvider,
  polygonProvider,
  historyProvider,
  type TStageProvider,
  type TVectorLayerProvider,
  type TMapProvider,
  type TDrawInteractionProvider,
  type TPolygonProvider,
  type THistoryProvider,
  TCurrentLayerProvider,
  currentLayerProvider,
} from "~/components/map/provider";

const style = new Style({
  // fill: new Fill({
  //   color: "rgba(255,255,255,0.4)",
  // }),
  fill: new Fill({
    color: "black",
  }),
});

export default defineNuxtComponent({
  props: {
    handleDrawStage: {
      type: Function as PropType<() => void>,
      required: true,
    },
    handleUploadStage: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup() {
    const config = useRuntimeConfig();

    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedHistory = inject<THistoryProvider>(historyProvider);
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);
    const injectedDrawInteraction = inject<TDrawInteractionProvider>(
      drawInteractionProvider,
    );
    const injectedCurrentLayer =
      inject<TCurrentLayerProvider>(currentLayerProvider);

    return {
      injectedMap,
      injectedStage,
      injectedVectorLayer,
      injectedDrawInteraction,
      injectedPolygon,
      injectedCurrentLayer,
      injectedHistory,
      apiUrl: config.public.apiUrl,
    };
  },
  methods: {
    onUploadShp() {
      this.$props.handleUploadStage();
      this.injectedStage?.set(2);
      this.injectedHistory?.set(2);
      this.injectedPolygon?.set(null);
    },
    onDrawPolygon() {
      this.injectedPolygon?.set(null);
      const map = this.injectedMap?.get();
      const vectorLayer = this.injectedVectorLayer?.get();
      if (
        map &&
        vectorLayer &&
        this.injectedStage &&
        this.injectedDrawInteraction &&
        this.injectedPolygon
      ) {
        vectorLayer.set("name", ADDED_VECTOR_LAYER);
        vectorLayer.setZIndex(Infinity);
        const updatedDraw = new Draw({
          source: vectorLayer.getSource() as VectorSource<Geometry>,
          type: "Polygon",
        });
        // Disable left click drag-pan interaction
        // this.dragPanInteraction?.setActive(true);

        updatedDraw.on("drawstart", () => {
          vectorLayer.getSource()?.clear();
          // Backspace to undo drawn polygon
          document.addEventListener("keydown", (e) => {
            if (e.key === "Backspace") {
              updatedDraw.removeLastPoint();
            }
          });
        });
        updatedDraw.on("drawend", (e) => {
          const feature: Feature<Polygon> = e.feature as Feature<Polygon>;
          feature.setStyle(styles(3));
          const polygon = feature.getGeometry() as Polygon;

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

                  vectorLayer?.getSource()?.forEachFeature(function (feature) {
                    vectorContext.drawFeature(feature, style);
                  });
                  context.globalCompositeOperation = "source-over";
                }
              }
            });
          });

          this.injectedPolygon?.set(polygon);

          // Enable left click drag-pan interaction
          // this.dragPanInteraction?.setActive(false);

          // Remove unused listener
          document.removeEventListener("keydown", (e) => {
            if (e.key === "Backspace") {
              updatedDraw.removeLastPoint();
            }
          });
        });

        this.injectedDrawInteraction.set(updatedDraw);
        map.addInteraction(updatedDraw);

        this.$props.handleDrawStage();
        this.injectedStage?.set(2);
        this.injectedHistory?.set(2);
      }
    },
  },
});
</script>

<template>
  <section class="fade-transition d-flex flex-column row-gap-4 px-3 pt-4 pb-4">
    <div class="d-flex flex-column row-gap-2">
      <!-- <Breadcrumb
        :back-callback="
          () => {
            const curStage = injectedStage?.get();

            if (curStage && curStage > 0) {
              injectedHistory?.set(curStage - 1);
              injectedStage?.set(curStage - 1);
            }
          }
        "
      /> -->
      <h6 class="fs-7 mb-1 text-neutral-800">
        {{ $t("dataAnalyzer.initial.I1") }}
      </h6>
      <p class="text-neutral-600 fs-9">
        {{ $t("dataAnalyzer.initial.I2") }}
      </p>
    </div>
    <div class="">
      <div class="row gx-3">
        <div class="col-6">
          <button
            class="rounded-3 fs-9 text-green-darker border border-1 border-green-primary w-100 h-100 text-start d-flex flex-column gap-2 p-3 btn-hover"
            type="button"
            data-bs-target=".layer-list-collapse"
            aria-expanded="false"
            aria-controls="layer-list-collapse"
            @click="onDrawPolygon"
          >
            <div class="d-flex flex-column gap-2">
              <NbsIconMapDrawPolygon class="draw-polygon-svg" />
              <p class="fw-semibold fs-8 lh-145 text-green-darker">
                {{ $t("dataAnalyzer.initial.I3") }}
              </p>
            </div>
            <div>
              <p class="fw-regular fs-18 lh-145 text-neutral-700">
                {{ $t("interactiveMap.U2") }}
              </p>
            </div>
          </button>
        </div>
        <div class="col-6">
          <button
            class="rounded-3 fs-9 text-green-darker border border-1 border-green-primary w-100 h-100 text-start d-flex flex-column gap-2 p-3 btn-hover"
            @click="onUploadShp"
          >
            <div class="d-flex flex-column gap-2">
              <NbsIconMapUploadShp filled class="upload-shp-svg" />
              <p class="fw-semibold fs-8 lh-145 text-green-darker">
                {{ $t("dataAnalyzer.initial.I4") }}
              </p>
            </div>
            <div>
              <p class="fw-regular fs-18 lh-145 text-neutral-700">
                {{ $t("interactiveMap.U3") }}
              </p>
            </div>
          </button>
        </div>
      </div>
      <!-- UNUSED COPY -->
      <!-- <p class="text-neutral-600 fs-9 text-center mt-3">
        {{ $t("dataAnalyzer.initial.I5") }}<br />
        {{ $t("dataAnalyzer.initial.I6") }}
      </p> -->
    </div>
  </section>
</template>

<style lang="scss" scoped>
.draw-polygon-svg {
  width: 38px;
  height: auto;
  color: white;
}

.upload-shp-svg {
  width: 32px;
  height: auto;
  background-color: transparent;
}

.btn-hover {
  background-color: white;
}

.btn-hover:hover {
  transition: background-color 0.5s;
  background-color: whitesmoke;

  .draw-polygon-svg {
    transition: color 0.5s;
    color: whitesmoke;
  }
}
</style>
