<script lang="ts">
import logo from "@/assets/images/logos/scene-white.png";

export default defineNuxtComponent({
  data() {
    return {
      logo,
    };
  },
});
</script>

<template>
  <footer class="w-100 bg-green-darker">
    <section class="max-w-lg w-100 mx-auto row m-0 py-5 text-white">
      <div class="col-lg-4 col-md-5 px-md-4 px-3">
        <NuxtLink href="/">
          <img :src="logo" alt="logo" :width="125" class="mb-3" />
        </NuxtLink>
        <p>
          {{ $t("headerFooter.F1") }}
        </p>
      </div>
      <div
        class="col-lg-2 col-md-3 offset-lg-3 offset-md-1 d-flex flex-column pt-md-2 pt-4 px-md-4 px-3"
      >
        <p class="mb-2 fs-7 fw-semibold">{{ $t("headerFooter.F2") }}</p>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="/"
        >
          {{ $t("headerFooter.H1") }}
        </NuxtLink>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="/interactive-map"
        >
          {{ $t("headerFooter.H2") }}
        </NuxtLink>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="/project-management"
        >
          {{ $t("headerFooter.H3") }}
        </NuxtLink>
      </div>
      <div class="col-sm-3 d-flex flex-column pt-md-2 pt-4 px-md-4 px-3">
        <p class="mb-2 fs-7 fw-semibold">{{ $t("headerFooter.F3") }}</p>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="https://scenecoalition.org"
          target="_blank"
        >
          {{ $t("headerFooter.F4") }}
        </NuxtLink>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="https://scenecoalition.org/our-updates"
          target="_blank"
        >
          {{ $t("headerFooter.F5") }}
        </NuxtLink>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="https://scenecoalition.org/about"
          target="_blank"
        >
          {{ $t("headerFooter.F6") }}
        </NuxtLink>
        <NuxtLink
          class="text-decoration-none link-light fs-8 fw-light mb-1"
          href="https://scenecoalition.org/contact"
          target="_blank"
        >
          {{ $t("headerFooter.F7") }}
        </NuxtLink>
      </div>
      <p class="text-center fs-8 fw-light col-12 pt-6">
        &copy; {{ $t("headerFooter.F8") }}
      </p>
    </section>
  </footer>
</template>
