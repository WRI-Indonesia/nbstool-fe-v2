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
  type TStageProvider,
  type TVectorLayerProvider,
  type TMapProvider,
  type TDrawInteractionProvider,
  type TPolygonProvider,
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
      apiUrl: config.public.apiUrl,
    };
  },
  methods: {
    onUploadShp() {
      this.$props.handleUploadStage();
      this.injectedStage?.set(2);
    },
    onDrawPolygon() {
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
      }
    },
  },
});
</script>

<template>
  <section class="fade-transition">
    <h6 class="fs-8 mb-1">{{ $t("dataAnalyzer.initial.I1") }}</h6>
    <p class="text-neutral-600 fs-9">
      {{ $t("dataAnalyzer.initial.I2") }}
    </p>
    <div class="p-3">
      <div class="row">
        <div class="col-6">
          <button
            class="rounded-3 fs-9 text-green-darker border border-green-darker w-100 h-100 all-center flex-column gap-2 p-3 btn-hover"
            type="button"
            data-bs-target=".layer-list-collapse"
            aria-expanded="false"
            aria-controls="layer-list-collapse"
            @click="onDrawPolygon"
          >
            <NbsIconMapDrawPolygon class="draw-polygon-svg" />
            {{ $t("dataAnalyzer.initial.I3") }}
          </button>
        </div>
        <div class="col-6">
          <button
            class="rounded-3 border border-green-darker w-100 h-100 all-center flex-column fs-9 gap-2 p-3 btn-hover text-green-darker"
            @click="onUploadShp"
          >
            <NbsIconMapUploadShp class="upload-shp-svg" />
            {{ $t("dataAnalyzer.initial.I4") }}
          </button>
        </div>
      </div>
      <p class="text-neutral-600 fs-9 text-center mt-3">
        {{ $t("dataAnalyzer.initial.I5") }}<br />
        {{ $t("dataAnalyzer.initial.I6") }}
      </p>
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
