<script lang="ts">
import Input from "~/components/map/data-analyzer/4-benefit/input.vue";
import Result from "~/components/map/data-analyzer/4-benefit/result/index.vue";
import {
  benefitProvider,
  type TBenefitProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  components: { Input, Result },
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);
    return {
      injectedBenefit,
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
    },
    hideBenefit() {
      this.$data.isBenefit = false;
      this.injectedBenefit?.set(null);
    },
  },
});
</script>

<template>
  <section id="benefit" class="fade-transition">
    <Input :class="isBenefit ? 'd-none' : ''" :show-benefit="showBenefit" />
    <Result v-if="isBenefit" :hide-benefit="hideBenefit" />
  </section>
</template>
