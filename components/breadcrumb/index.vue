<script lang="ts">
import {
  stageProvider,
  climateProvider,
  natureProvider,
  peopleProvider,
  siteInformationProvider,
  historyProvider,
  type TStageProvider,
  type THistoryProvider,
  type TClimateProvider,
  type TNatureProvider,
  type TPeopleProvider,
  type TSiteInformationProvider,
} from "~/components/map/provider";

import type { PeopleGeneralDto } from "~/components/map/data-analyzer/3-current-condition/people";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  props: {
    backCallback: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup() {
    const auth = useAuthStore();

    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedHistory = inject<THistoryProvider>(historyProvider);
    // const injectedIsShowDataAnalyzer = inject<TIsShowDataAnalyzerProvider>(
    //   isShowDataAnalyzerProvider,
    // );
    const injectedNature = inject<TNatureProvider>(natureProvider);
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const injectedClimate = inject<TClimateProvider>(climateProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    const gtm = useGtm();

    return {
      auth,
      gtm,
      injectedStage,
      injectedHistory,
      // injectedIsShowDataAnalyzer,
      injectedNature,
      injectedPeople,
      injectedClimate,
      injectedSiteInformation,
    };
  },
  data() {
    return {
      isLoading: false,
      errMessage: null as string | null,
      isVerified: false,
      // form,
    };
  },
  mounted() {
    // console.log("niucee", this.injectedStage?.get());
  },
  methods: {
    moveToStage(stageNumber: number) {
      if (!this.injectedStage) return;

      const currStage = this.injectedStage.get();

      if (currStage === stageNumber) return;

      this.injectedStage?.set(stageNumber);
    },
    handleClickNext() {
      const cur = this.injectedStage?.get();
      if (!cur) return;

      this.gtm?.push({
        event: "da-next-button-click",
      });

      if (cur + 1 === 6 && !this.auth.getData()?.isLoggedIn) {
        this.auth.handleCurrent("LOGIN");
        this.auth.showModal();

        return;
      }

      this.moveToStage(cur + 1);

      const hist = this.injectedHistory?.get();

      if (hist === undefined) return;

      if (hist < cur + 1) this.injectedHistory?.set(cur + 1);
    },
  },
  computed: {
    isNextDisabled(): boolean {
      return (
        !!this.injectedPeople?.get() &&
        !!this.injectedNature?.get() &&
        !!this.injectedClimate?.get() &&
        !!this.injectedSiteInformation?.get()
      );
    },
  },
});
</script>

<template>
  <div
    v-if="!(injectedHistory?.get() && injectedHistory?.get() === 1)"
    class="d-flex flex-row justify-content-between"
  >
    <div class="d-flex flex-row align-items-center gap-2">
      <button
        class="bg-white border rounded-circle d-flex gap-2 align-items-center darken-hover-light align-self-start p-1 px-2"
        @click="
          () => {
            backCallback();
            gtm?.push({
              event: 'da-navigation-back',
            });
          }
        "
        style="
          aspect-ratio: 1 / 1;
          border-color: rgba(71, 84, 103, 1);
          color: rgba(71, 84, 103, 1);
        "
      >
        <NbsIconChevronLeft class="m-0" />
        <!-- UNUSED COPY -->
        <!-- <span class="fs-6 fw-bold">{{ $t("dataAnalyzer.drawPolygon.DP1") }}</span> -->
      </button>
      <button
        class="bg-white border-0 rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-2 pr-2 nbs-breadcrumb"
        :class="
          injectedStage?.get() && injectedStage?.get() === 2
            ? 'disabled'
            : 'active darken-hover-light'
        "
        @click="
          () => {
            injectedHistory?.set(1);
            moveToStage(1);

            gtm?.push({ event: 'da-select-location-click' });
          }
        "
        :disabled="injectedStage?.get() === 2"
      >
        <p class="fs-9 lh-120 fw-semibold">
          {{ $t("interactiveMap.BC1") }}
        </p>
      </button>
      <div
        v-if="injectedHistory?.get() && injectedHistory?.get() > 2"
        class="d-flex flex-row align-items-center gap-2"
      >
        <NbsIconChevronRight
          class="m-0 fs-8 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 3
              ? 'disabled'
              : 'active'
          "
        />
        <button
          class="bg-white border-0 rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-2 pr-2 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 3
              ? 'disabled'
              : 'active darken-hover-light'
          "
          @click="
            {
              moveToStage(3);

              gtm?.push({
                event: 'da-current-condition-click',
              });
            }
          "
          :disabled="injectedStage?.get() === 3"
        >
          <p class="fs-9 lh-120 fw-semibold">{{ $t("interactiveMap.BC2") }}</p>
        </button>
      </div>
      <div
        v-if="injectedHistory?.get() && injectedHistory?.get() > 3"
        class="d-flex flex-row align-items-center gap-2"
        :style="{
          color:
            injectedStage?.get() && injectedStage?.get() === 4
              ? 'rgba(71, 84, 103, 1)'
              : 'rgba(0, 0, 0, 0.3)',
        }"
      >
        <NbsIconChevronRight
          class="m-0 fs-8 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 4
              ? 'disabled'
              : 'active'
          "
        />
        <button
          class="bg-white border-0 rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-2 pr-2 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 4
              ? 'disabled'
              : 'active darken-hover-light'
          "
          @click="
            () => {
              moveToStage(4);

              gtm?.push({
                event: 'da-select-intervention-click',
              });
            }
          "
          :disabled="injectedStage?.get() === 4"
        >
          <p class="fs-9 lh-120 fw-semibold">{{ $t("interactiveMap.BC3") }}</p>
        </button>
      </div>
      <div
        v-if="injectedHistory?.get() && injectedHistory?.get() > 4"
        class="d-flex flex-row align-items-center gap-2"
        :style="{
          color:
            injectedStage?.get() && injectedStage?.get() === 5
              ? 'rgba(71, 84, 103, 1)'
              : 'rgba(0, 0, 0, 0.3)',
        }"
      >
        <NbsIconChevronRight
          class="m-0 fs-8 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 5
              ? 'disabled'
              : 'active'
          "
        />
        <button
          class="bg-white border-0 rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-2 pr-2 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 5
              ? 'disabled'
              : 'active darken-hover-light'
          "
          @click="
            () => {
              moveToStage(5);

              gtm?.push({
                event: 'da-benefit-data-click',
              });
            }
          "
          :disabled="injectedStage?.get() === 5"
        >
          <p class="fs-9 lh-120 fw-semibold">{{ $t("interactiveMap.BC4") }}</p>
        </button>
      </div>
      <div
        v-if="injectedHistory?.get() && injectedHistory?.get() >= 6"
        class="d-flex flex-row align-items-center gap-2"
        :style="{
          color:
            injectedStage?.get() && injectedStage?.get() === 6
              ? 'rgba(71, 84, 103, 1)'
              : 'rgba(0, 0, 0, 0.3)',
        }"
      >
        <NbsIconChevronRight
          class="m-0 fs-8 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 6
              ? 'disabled'
              : 'active'
          "
        />
        <button
          class="bg-white border-0 rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-2 pr-2 nbs-breadcrumb"
          :class="
            injectedStage?.get() && injectedStage?.get() === 6
              ? 'disabled'
              : 'active darken-hover-light'
          "
          @click="
            () => {
              moveToStage(6);

              gtm?.push({
                event: 'da-project-document-click',
              });
            }
          "
          :disabled="injectedStage?.get() === 6"
        >
          <p class="fs-9 lh-120 fw-semibold">{{ $t("interactiveMap.BC5") }}</p>
        </button>
      </div>
    </div>
    <div
      v-if="
        injectedStage?.get() &&
        (injectedStage?.get() === 3 || injectedStage?.get() === 5)
      "
    >
      <button
        class="bg-white border rounded-pill d-flex flex-row gap-2 align-items-center py-1 pl-3 pr-2 nbs-breadcrumb-next"
        :class="!isNextDisabled ? 'disabled' : 'darken-hover-light'"
        :disabled="!isNextDisabled"
        @click="handleClickNext()"
      >
        <span class="fs-9 fw-bold"> {{ $t("interactiveMap.BC6") }} </span>
        <NbsIconChevronRight class="m-0 fs-8" />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.nbs-breadcrumb {
  color: rgba(71, 84, 103, 1);
}
.nbs-breadcrumb.active {
  color: rgba(0, 0, 0, 0.3);
}
.nbs-breadcrumb-next {
  color: rgba(71, 84, 103, 1);
  border-color: rgba(71, 84, 103, 1);
}
.nbs-breadcrumb-next.disabled {
  color: rgba(0, 0, 0, 0.3);
  border-color: rgba(0, 0, 0, 0.3);
}
</style>
