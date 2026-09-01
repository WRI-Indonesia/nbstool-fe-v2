<script lang="ts">
import { AxiosError } from "axios";

export default defineNuxtComponent({
  name: "ApiHandler",
  props: {
    apiCallback: {
      type: Function as PropType<() => Promise<void>>,
      required: true,
    },
    getDataOnInit: { type: Boolean, default: true },
    spinnerContainerClass: { type: String, default: "" },
  },
  data() {
    return {
      errMsg: undefined as string | undefined,
      isLoading: this.getDataOnInit,
    };
  },
  methods: {
    getData() {
      this.errMsg = undefined;
      this.isLoading = true;
      this.apiCallback()
        .catch((e: AxiosError<{ detail?: string; error?: string }>) => {
          this.errMsg =
            e.response?.data?.detail ??
            e.response?.data?.error ??
            "Something went wrong in our side";
        })
        .finally(() => (this.isLoading = false));
    },
  },
  mounted() {
    if (this.getDataOnInit) {
      this.getData();
    }
  },
});
</script>

<template>
  <div class="h-100 w-100">
    <div
      :class="
        isLoading ? `all-center h-100 w-100 ${spinnerContainerClass}` : 'd-none'
      "
    >
      <div class="spinner-border text-green-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <div
      :class="
        !isLoading && errMsg
          ? 'bg-error-100 rounded-3 p-3 all-center flex-column text-center'
          : 'd-none'
      "
    >
      <NbsIconMapTriangleWarning filled class="fs-2 mb-3 text-error-500" />
      <h6 class="text-error-400">Ouch</h6>
      <p class="fs-9 mb-3 fw-light text-error-300">{{ errMsg }}</p>
      <button
        class="btn btn-outline-green-primary rounded-pill btn-sm bg-white text-green-primary darken-hover-light fade-transition fs-9"
        @click="getData"
      >
        Try Again <NbsIconMapRefresh filled class="fs-5" />
      </button>
    </div>
    <div :class="!isLoading && !errMsg ? '' : 'd-none'">
      <slot />
    </div>
  </div>
</template>
