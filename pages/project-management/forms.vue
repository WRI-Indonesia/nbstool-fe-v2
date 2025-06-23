<script lang="ts">
export default defineNuxtComponent({
  setup() {
    useHead({
      title: "NbS Tool: Project Management",
    });
  },
});
</script>

<template>
  <div class="bg-neutral-100 pt-9 pb-4">
    <div class="max-w-lg w-100 mx-auto px-4">
      <ProjectManagementFormHeader />
      <div class="d-flex flex-row gap-5 mt-4">
        <div class="col-4">
          <ProjectManagementFormSide />
        </div>
        <div class="col-8">
          <ProjectManagementFormInput />
        </div>
      </div>
    </div>
  </div>
</template>
