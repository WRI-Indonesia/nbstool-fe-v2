<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import type {
  NatureDto,
  NatureResDto,
} from "~/components/map/data-analyzer/3-current-condition/nature/index";
import {
  natureProvider,
  type TNatureProvider,
} from "~/components/map/provider";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const injectedNature = inject<TNatureProvider>(natureProvider);
    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedNature,
      auth,
    };
  },
  data() {
    return {
      data: null as NatureDto | null,
    };
  },
  methods: {
    getData() {
      const data = {
        section_type: "nature",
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
        .then((res: AxiosResponse<NatureResDto>) => {
          const natureData = res.data.result.nature;
          this.$data.data = natureData;
          this.injectedNature?.set(natureData);
        });
    },
  },
  computed: {
    fliiIntegrity() {
      const flii = this.$data.data?.flii.integrity?.toLowerCase() ?? "";
      if (flii.includes("low"))
        return this.$t("dataAnalyzer.currentCondition.N6");
      if (flii.includes("med"))
        return this.$t("dataAnalyzer.currentCondition.N7");
      if (flii.includes("high"))
        return this.$t("dataAnalyzer.currentCondition.N8");
      return "-";
    },
  },
});
</script>

<template>
  <section id="current-condition-nature">
    <ApiHandler :api-callback="getData">
      <div>
        <div class="row gx-3 mb-3">
          <div class="col-7">
            <div class="flora-fauna-section rounded-3 p-3 h-100">
              <div class="fs-10 fw-semibold lh-145 text-green-darker mb-2">
                {{ $t("dataAnalyzer.currentCondition.N2") }}
              </div>
              <div class="fs-5 fw-semibold lh-120 text-green-darker mb-1">
                {{ Math.ceil(data?.richness.endangered ?? 0) }}
              </div>
              <div class="fs-9 fw-medium lh-145 text-green-darker">
                {{ $t("dataAnalyzer.currentCondition.N4") }}
              </div>
            </div>
          </div>
          <div class="col-5">
            <div class="h-100 rounded-3 bg-green-lighter p-3">
              <div
                class="fs-10 fw-semibold lh-145 text-green-darker mb-2 lh-145"
              >
                {{ $t("dataAnalyzer.currentCondition.N5") }}
              </div>
              <div class="fs-3 fw-semibold text-green-darker lh-120 mb-2">
                {{ data?.flii.index }}*
              </div>
              <NbsIconDataAnalyzerIntegrity
                style="height: 100px; width: 100px; margin-left: -15px"
                filled
              />
              <div class="fs-9 fw-regular lh-145 text-green-darker mt-1">
                *{{ fliiIntegrity }}
              </div>
            </div>
          </div>
        </div>
        <div
          class="biodiversity-wildlife-section rounded-3 p-3 pt-4 text-white position-relative"
        >
          <div class="fs-10 fw-semibold lh-145 mb-3">
            {{ $t("dataAnalyzer.currentCondition.N9") }}
          </div>
          <div class="row g-2">
            <div class="col-4">
              <div class="bg-item text-center rounded-3 p-2 h-100">
                <div class="fs-9 fw-medium lh-145">
                  {{ $t("dataAnalyzer.currentCondition.N10") }}
                </div>
                <div class="fs-5 fw-medium lh-120 my-1">
                  {{ data?.wildlife.amphibi ?? 0 }}
                </div>
                <div class="fs-10 fw-regular lh-145 opacity-75">
                  {{ $t("dataAnalyzer.currentCondition.N16") }}
                </div>
              </div>
            </div>
            <div class="col-4">
              <div class="bg-item text-center rounded-3 p-2 h-100">
                <div class="fs-9 fw-medium lh-145">
                  {{ $t("dataAnalyzer.currentCondition.N11") }}
                </div>
                <div class="fs-5 fw-medium lh-120 my-1">
                  {{ data?.wildlife.bird ?? 0 }}
                </div>
                <div class="fs-10 fw-regular lh-145 opacity-75">
                  {{ $t("dataAnalyzer.currentCondition.N16") }}
                </div>
              </div>
            </div>
            <div class="col-4">
              <div class="bg-item text-center rounded-3 p-2 h-100">
                <div class="fs-9 fw-medium lh-145">
                  {{ $t("dataAnalyzer.currentCondition.N12") }}
                </div>
                <div class="fs-5 fw-medium lh-120 my-1">
                  {{ data?.wildlife.mammal ?? 0 }}
                </div>
                <div class="fs-10 fw-regular lh-145 opacity-75">
                  {{ $t("dataAnalyzer.currentCondition.N16") }}
                </div>
              </div>
            </div>
            <div class="col-4">
              <div class="bg-item text-center rounded-3 p-2 h-100">
                <div class="fs-9 fw-medium lh-145">
                  {{ $t("dataAnalyzer.currentCondition.N13") }}
                </div>
                <div class="fs-5 fw-medium lh-120 my-1">
                  {{ data?.wildlife.reptile ?? 0 }}
                </div>
                <div class="fs-10 fw-regular lh-145 opacity-75">
                  {{ $t("dataAnalyzer.currentCondition.N16") }}
                </div>
              </div>
            </div>
            <div class="col-4">
              <div
                class="bg-final-item bg-green-darker text-center rounded-3 p-2 h-100"
              >
                <div class="fs-9 fw-medium lh-145">
                  {{ $t("dataAnalyzer.currentCondition.N15") }}
                </div>
                <div class="fs-5 fw-medium lh-120 my-1">
                  {{ data?.wildlife.sum_all ?? 0 }}
                </div>
                <div class="fs-10 fw-regular lh-145 opacity-75">
                  {{ $t("dataAnalyzer.currentCondition.N16") }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ApiHandler>
  </section>
</template>

<style lang="scss" scoped>
.flora-fauna-section {
  background-image: url("assets/images/data-analyzer/bg-flora-fauna.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}

.biodiversity-wildlife-section {
  background-image: url("assets/images/data-analyzer/bg-tiger.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  .bg-item {
    border: 1px solid;
    border-image-source: linear-gradient(
      48.91deg,
      #ffffff -26.54%,
      rgba(255, 255, 255, 0) 60.81%
    );
    box-shadow: -5px 8px 24px 0px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(4px);
  }

  .bg-item::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 0.5px;
    border-radius: 0.25rem;
    background: linear-gradient(
      36deg,
      #ffffff -26.54%,
      rgba(255, 255, 255, 0) 60.81%
    );
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }

  .bg-final-item {
    border: 1px solid;
    border-image-source: linear-gradient(
      48.91deg,
      #ffffff -26.54%,
      rgba(255, 255, 255, 0) 60.81%
    );
    box-shadow: -5px 8px 24px 0px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(4px);
  }

  .bg-final-item::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 0.5px;
    border-radius: 0.25rem;
    background: linear-gradient(
      270deg,
      #ffffff -26.54%,
      rgba(255, 255, 255, 0) 60.81%
    );
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
  }
}
</style>
