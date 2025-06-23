<script lang="ts">
import { getCookie, setCookie } from "~/utils/helper";
import { COOKIES_PERMISSION } from "~/utils/const";

export default defineNuxtComponent({
  data() {
    return {
      isShow: false,
    };
  },
  methods: {
    onAllow() {
      setCookie(COOKIES_PERMISSION, "true", 30);
      this.$data.isShow = false;
    },
    onReject() {
      setCookie(COOKIES_PERMISSION, "false", 30);
      this.$data.isShow = false;
    },
  },
  mounted() {
    const cookie = getCookie(COOKIES_PERMISSION);
    if (!cookie) this.$data.isShow = true;
  },
});
</script>

<template>
  <div
    v-if="isShow"
    style="z-index: 10000000"
    class="position-fixed bottom-0 vw-100 vh-100 bg-dark bg-opacity-50 d-flex align-items-end pb-5 px-4"
  >
    <div class="w-100 max-w-md mx-auto bg-green-primary p-2 py-3 rounded-3 row">
      <div class="col-md-7 d-flex gap-3 align-items-center text-white">
        <NbsIconAuthCheckCircle
          style="width: 35px; height: 35px"
          class="text-green-primary"
        />
        <div class="flex-1">
          <h6 class="mb-1">{{ $t("cookie.title") }}</h6>
          <p class="fs-8 fw-light">{{ $t("cookie.description") }}</p>
        </div>
      </div>
      <div
        class="col-md-5 d-flex flex-md-row flex-column gap-2 align-items-center mt-3 mt-md-0"
      >
        <button
          class="btn btn-sm btn-outline-light rounded-pill flex-1 py-2 px-1 w-100"
          @click="onReject"
        >
          {{ $t("cookie.rejectBtn") }}
        </button>
        <button
          class="btn btn-sm btn-light text-green-primary rounded-pill flex-1 py-2 px-1 w-100"
          @click="onAllow"
        >
          {{ $t("cookie.allowBtn") }}
        </button>
      </div>
    </div>
  </div>
</template>
