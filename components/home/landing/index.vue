<template>
  <HomeLandingParallax>
    <div class="container-default mx-auto h-100">
      <div class="all-center pb-8 flex-column h-100 text-center">
        <p class="fs-0 fw-semibold mb-2">{{ $t("home.landingTitle") }}</p>
        <p class="w-100 max-w-sm mx-auto fw-light fs-6 mb-3">
          {{ $t("home.landingDesc") }}
        </p>
        <button
          type="button"
          class="btn btn-green-primary rounded-pill d-flex gap-1 px-4"
          @click="() => $router.push({ path: '/interactive-map' })"
        >
          {{ $t("home.landingPrimaryBtn") }}
          <NbsIconMap class="fs-5" style="margin-top: 2px" />
        </button>
      </div>
    </div>
  </HomeLandingParallax>
</template>
