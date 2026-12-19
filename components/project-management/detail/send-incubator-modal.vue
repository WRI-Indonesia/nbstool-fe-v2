<script lang="ts">
const CARBON_RIGHTS_OPTIONS = [
  { value: "secured", label: "Secured" },
  { value: "not_secured", label: "Not secured" },
  { value: "in_process", label: "In the process of securing" },
] as const;

export default defineNuxtComponent({
  props: {
    projectId: { type: String, required: true },
  },
  data() {
    return {
      options: CARBON_RIGHTS_OPTIONS,
      carbonRights: null as string | null,
    };
  },
  mounted() {
    // reset when closed by X, Cancel or backdrop
    this.$el.addEventListener("hidden.bs.modal", () => {
      this.carbonRights = null;
    });
  },
  methods: {
    closeModal() {
      document.getElementById("sendIncubatorModalCloseBtn")?.click();
    },
    onSubmit() {
      if (!this.carbonRights) return;
      // shortcut: no backend yet, wire POST { project_id, carbon_rights } when the endpoint exists
      console.log("TODO send to incubator", {
        project_id: this.projectId,
        carbon_rights: this.carbonRights,
      });
      const { $toast } = useNuxtApp();
      $toast.success("Project has been successfully sent to the incubator!");
      this.closeModal();
    },
  },
});
</script>

<template>
  <div
    id="sendIncubatorModal"
    class="modal fade"
    tabindex="-1"
    aria-labelledby="sendIncubatorModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content rounded-4 p-4">
        <div
          class="d-flex justify-content-between align-items-start gap-3 mb-4"
        >
          <h5
            id="sendIncubatorModalLabel"
            class="fw-bold text-neutral-900 mb-0"
          >
            Are carbon rights secured to the land for more than 25 years?
          </h5>
          <button
            id="sendIncubatorModalCloseBtn"
            type="button"
            class="btn-close fs-8 p-2 bg-neutral-100 rounded-2"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>

        <div class="d-flex flex-column gap-3 mb-4" role="radiogroup">
          <label
            v-for="option in options"
            :key="option.value"
            class="d-flex align-items-center gap-3 border rounded-3 p-3 pointer"
            :class="carbonRights === option.value ? 'border-green-primary' : ''"
          >
            <input
              v-model="carbonRights"
              type="radio"
              name="carbonRights"
              class="form-check-input m-0 pointer"
              :value="option.value"
            />
            <span class="fs-8 text-neutral-900">{{ option.label }}</span>
          </label>
        </div>

        <div class="d-flex justify-content-end gap-3">
          <button
            type="button"
            class="btn bg-white border rounded-3 px-4 fw-bold"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-green-primary rounded-3 px-4 fw-bold"
            :disabled="!carbonRights"
            @click="onSubmit"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
