<script lang="ts">
import Polygon from "ol/geom/Polygon";
import { Interaction } from "ol/interaction";
import axios, { AxiosResponse } from "axios";
import { PropType } from "vue";
import Draw from "./draw.vue";
import Upload from "./upload.vue";
import {
  stageProvider,
  type TStageProvider,
  type TReselectLocationProvider,
  reselectLocationProvider,
  polygonProvider,
  type TPolygonProvider,
  drawInteractionProvider,
  type TDrawInteractionProvider,
  vectorLayerProvider,
  type TVectorLayerProvider,
  mapProvider,
  historyProvider,
  type TMapProvider,
  type THistoryProvider,
} from "~/components/map/provider";
import { IInputPolygonRes } from "~/components/map/data-analyzer/2-confirm-polygon/models";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: { Draw, Upload },
  props: {
    condition: { type: String as PropType<"draw" | "upload">, required: true },
  },
  setup() {
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedHistory = inject<THistoryProvider>(historyProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);
    const injectedDrawInteraction = inject<TDrawInteractionProvider>(
      drawInteractionProvider,
    );
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
      () => null,
    );

    const config = useRuntimeConfig();
    const auth = useAuthStore();

    return {
      reselectLocation,
      injectedStage,
      injectedHistory,
      injectedPolygon,
      injectedDrawInteraction,
      injectedVectorLayer,
      injectedMap,
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      isLoading: false,
      inputResData: null as IInputPolygonRes | null,
    };
  },
  methods: {
    handleResetPolygon() {
      this.injectedVectorLayer?.get().getSource()?.clear();
      this.injectedPolygon?.set(null);

      const drawInteraction = this.injectedDrawInteraction?.get();
      if (drawInteraction) {
        this.injectedMap
          ?.get()
          ?.addInteraction(this.injectedDrawInteraction?.get() as Interaction);
      }
    },
  },
  computed: {
    isTooBig() {
      return this.inputResData?.result.exceed_size;
    },
    measure() {
      return this.inputResData?.result.area_size ?? 0;
    },
    maxDrawArea() {
      return Number(this.inputResData?.result.user_limit ?? 0);
    },
    polygon() {
      return this.injectedPolygon?.get();
    },
  },
  watch: {
    polygon(data: Polygon) {
      if (!data) return;
      const polygon = data.clone();
      if (polygon) {
        this.$data.isLoading = true;
        const transformPolygon = polygon.transform(
          "EPSG:3857",
          "EPSG:4326",
        ) as Polygon;
        const coordinates = transformPolygon.getCoordinates();
        const sessionId = this.auth.sessionId ?? "";
        const data = {
          type: "Feature",
          session_id: sessionId,
          geometry: {
            type: transformPolygon.getType(),
            coordinates,
          },
          user_id: this.auth.userId ?? 0,
        };
        axios
          .post(`${this.apiUrl}/geos/polygon`, data)
          .then((res: AxiosResponse<IInputPolygonRes>) => {
            const drawInteraction = this.injectedDrawInteraction?.get();
            if (drawInteraction) {
              this.injectedMap?.get()?.removeInteraction(drawInteraction);
            }
            if (res.data.result.session_id) {
              this.auth.$patch({ sessionId: res.data.result.session_id });
            }
            this.inputResData = res.data;
          })
          .catch((err) => alert(err.message))
          .finally(() => (this.$data.isLoading = false));
      }
    },
  },
});
</script>

<template>
  <section
    v-if="!isLoading"
    class="d-flex flex-column gap-2 fade-transition text-neutral-800 px-3 pt-4 pb-4"
  >
    <Breadcrumb
      :back-callback="
        () => {
          if (reselectLocation) reselectLocation();
        }
      "
    />

    <Draw v-if="$props.condition === 'draw'" />
    <Upload v-if="$props.condition === 'upload'" />

    <div
      v-if="injectedPolygon?.get()"
      class="bg-neutral-100 border border-2 border-neutral-400 p-3 rounded fade-transition mt-3"
    >
      <div
        class="flex-column p-3 rounded mb-4 shadow-sm"
        :class="isTooBig ? 'bg-white' : 'bg-green-darker'"
      >
        <div
          class="align-items-center flex-column p-3 text-center rounded"
          :class="
            isTooBig
              ? 'bg-error-100 border-dot border-error-300'
              : 'bg-green-primary'
          "
        >
          <p
            class="fs-7 mb-3"
            :class="isTooBig ? 'text-error-400' : 'text-white'"
          >
            {{ $t("dataAnalyzer.drawPolygon.DP4") }}
          </p>
          <p
            class="fs-3 fw-bold"
            :class="isTooBig ? 'text-error-400' : 'text-white'"
          >
            {{ measure.toLocaleString("en-US") }} Ha
          </p>
        </div>
      </div>

      <div v-if="measure < maxDrawArea">
        <h6 class="mb-3">{{ $t("dataAnalyzer.drawPolygon.DP8") }}</h6>
        <div class="d-flex gap-3">
          <button
            class="btn btn-sm border-neutral-800 text-neutral-800 fw-semibold flex-1 rounded-pill"
            @click="handleResetPolygon"
          >
            {{ $t("dataAnalyzer.drawPolygon.DP10") }}
          </button>
          <button
            class="btn btn-sm btn-green-primary flex-1 rounded-pill"
            @click="
              () => {
                injectedStage?.set(3);
                injectedHistory?.set(3);
              }
            "
          >
            {{ $t("dataAnalyzer.drawPolygon.DP9") }}
          </button>
        </div>
      </div>

      <div v-else>
        <h6 class="mb-2 text-error-500">
          <NbsIconMapTriangleWarning filled class="fs-5" /> The area is too big
        </h6>
        <p class="fs-9 mb-3 text-error-300">
          Your project area currently exceeds
          {{ maxDrawArea.toLocaleString("en") }} ha. Please adjust it
          accordingly!
        </p>
        <button
          class="btn btn-sm btn-green-primary rounded-pill w-100"
          @click="handleResetPolygon"
        >
          Reselect area
        </button>
      </div>
    </div>
  </section>

  <section v-else class="all-center flex-column gap-3 px-3 pt-4 pb-4">
    <div
      class="spinner-border m-2 text-green-secondary"
      style="height: 3.5rem; width: 3.5rem"
      role="status"
    >
      <span class="visually-hidden">Loading...</span>
    </div>
    <h6 class="fs-7">{{ $t("dataAnalyzer.analyzing.A1") }}</h6>
  </section>
</template>
