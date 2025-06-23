<script lang="ts">
export default defineNuxtComponent({
  setup() {
    const route = useRoute();
    const currentSection = Number(route.params.no);

    return {
      currentSection,
    };
  },
  methods: {
    submit() {
      document
        .getElementById(`project-form-submit-button-${this.currentSection}`)
        ?.click();
    },
  },
});
</script>

<template>
  <section>
    <div
      style="color: rgba(63, 66, 84, 1); top: 70px; z-index: 200"
      class="d-flex flex-row justify-content-between align-items-center fw-semibold px-3 pb-4 border-bottom border-bottom-1 border-neutral-400 mb-2 position-fixed bg-neutral-100 max-w-lg w-100 mx-auto px-4 pt-4"
    >
      <h4>Generate Project Document</h4>
      <!-- <div class="d-flex flex-row form-inline align-items-center col-6 gap-3"> -->
      <!-- <label for="selectProjectTemplate" class="fs-8 fw-medium text-nowrap">
          Select Document Template
        </label>
        <select
          id="selectProjectTemplate"
          class="form-select text-neutral-800 fw-medium"
        >
          <option>CCB</option>
          <option>General</option>
        </select> -->
      <button
        class="btn btn-outline-green-primary rounded-pill px-4 text-nowrap btn-sm fs-8"
        @click="submit"
      >
        Save the draft
      </button>
      <!-- </div> -->
    </div>
  </section>
</template>
