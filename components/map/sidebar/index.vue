<script lang="ts">
export default defineNuxtComponent({});
</script>

<template>
  <div
    class="h-100 d-flex flex-column justify-content-between gap-3 bg-green-primary-lighter shadow"
    style="padding-top: 72px; padding-bottom: 12px"
  >
    <MapSidebarLayer />
    <div
      id="project-management-sidebar-button"
      class="border-0 all-center bg-transparent flex-column gap-2"
    >
      <a
        href="/project-management"
        class="btn btn-green-primary rounded-circle border-0 p-2"
      >
        <span
          class="bg-green-darker rounded-circle all-center border border-neutral-600"
          style="height: 50px; width: 50px"
        >
          <NbsIconMapProject style="width: 25px; height: 25px" />
        </span>
      </a>
      <div class="text-center fs-9 text-white">
        {{ $t("interactiveMap.O2") }}
      </div>
    </div>
  </div>
</template>
