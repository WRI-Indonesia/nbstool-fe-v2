<script lang="ts">
import Input from "~/components/map/data-analyzer/4-benefit/input.vue";
import Result from "~/components/map/data-analyzer/4-benefit/result/index.vue";
import {
  benefitProvider,
  stageProvider,
  historyProvider,
  type TBenefitProvider,
  type TStageProvider,
  type THistoryProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  components: { Input, Result },
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedHistory = inject<THistoryProvider>(historyProvider);
    return {
      injectedBenefit,
      injectedStage,
      injectedHistory,
    };
  },
  data() {
    return {
      isBenefit: false,
    };
  },
  methods: {
    showBenefit() {
      this.$data.isBenefit = true;

      const history = this.injectedHistory?.get();

      if (!history) return;

      if (history < 5) {
        this.injectedHistory?.set(5);
      }

      this.injectedStage?.set(5);
    },
    hideBenefit() {
      this.$data.isBenefit = false;
      this.injectedBenefit?.set(null);

      this.injectedStage?.set(4);
    },
  },
});
</script>

<template>
  <section id="benefit" class="">
    <!-- <Breadcrumb
      :back-callback="
        () => {
          const curStage = injectedStage?.get();

          if (curStage && curStage > 0) injectedStage?.set(curStage - 1);
        }
      "
    /> -->
    <Input
      :class="injectedStage?.get() === 5 ? 'd-none' : ''"
      :show-benefit="showBenefit"
    />
    <Result v-if="injectedStage?.get() === 5" :hide-benefit="hideBenefit" />
  </section>
</template>
