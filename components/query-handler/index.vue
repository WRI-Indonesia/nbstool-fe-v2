<script lang="ts">
import type { UseQueryReturnType } from "@tanstack/vue-query";

export default defineNuxtComponent({
  name: "QueryHandler",
  props: {
    queryObject: {
      type: Object as PropType<UseQueryReturnType<Object, Error>>,
      required: true,
    },
  },
});
</script>

<template>
  <div class="h-100 w-100">
    <div :class="queryObject.isFetching ? 'all-center h-100 w-100' : 'd-none'">
      <div class="spinner-border text-green-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <div
      :class="
        !queryObject.isFetching && queryObject.isError
          ? 'bg-error-100 rounded-3 p-3 all-center flex-column text-center'
          : 'd-none'
      "
    >
      <NbsIconMapTriangleWarning filled class="fs-2 mb-3 text-error-500" />
      <h6 class="text-error-400">Ouch</h6>
      <p class="fs-9 mb-3 fw-light text-error-300">{{ queryObject.error }}</p>
      <button
        class="btn btn-outline-green-primary rounded-pill btn-sm bg-white text-green-primary darken-hover-light fade-transition fs-9"
        @click="queryObject.refetch"
      >
        Try Again <NbsIconMapRefresh filled class="fs-5" />
      </button>
    </div>
    <div :class="!queryObject.isFetching && !queryObject.error ? '' : 'd-none'">
      <slot />
    </div>
  </div>
</template>
