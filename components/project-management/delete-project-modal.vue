<script lang="ts">
import { Form, ErrorMessage, Field } from "vee-validate";
import axios from "axios";
import { PropType } from "vue";
import { IProject } from "~/components/project-management/models";

export default defineNuxtComponent({
  props: {
    currentProject: {
      type: Object as PropType<IProject | null>,
      required: false,
      default: null,
    },
    resetProject: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  components: {
    Form,
    ErrorMessage,
    Field,
  },
  setup() {
    const config = useRuntimeConfig();

    const queryClient = useQueryClient();

    return {
      config,
      queryClient,
    };
  },
  data() {
    return {
      loading: false,
    };
  },
  methods: {
    closeModal() {
      const btn = document.getElementById("deleteProjectModalCloseButton");
      if (btn) btn.click();
    },
    handleDelete() {
      const { $toast } = useNuxtApp();

      this.$data.loading = true;

      axios
        .delete(`${this.config.public.apiUrl}/projects`, {
          data: {
            project_id: this.currentProject?.project_id ?? "",
          },
        })
        .then(() => {
          $toast.success("Success delete!");
          this.queryClient.invalidateQueries({ queryKey: ["project-list"] });
          this.resetProject();
          this.closeModal();
        })
        .catch((error) => {
          $toast.error(`Error deleting project: ${error.message}`);
        })
        .finally(() => {
          this.$data.loading = false;
        });
    },
  },
});
</script>

<template>
  <div id="deleteProjectModal" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content p-3 px-4 rounded-4">
        <div class="modal-header p-1 border-0">
          <button
            id="deleteProjectModalCloseButton"
            type="button"
            class="btn-close fs-7"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div
          class="d-flex flex-column align-items-center gap-4-5 position-relative"
        >
          <div class="p-1">
            <Icon name="ph:trash" size="60px" />
          </div>

          <div class="text-center text-neutral-800">
            <p class="fw-semibold mb-2" style="font-size: 24px">
              {{ $t("projectManagement.deleteProjectModal.DPM1") }}
            </p>
            <p class="fw-regular fs-8">
              {{ $t("projectManagement.deleteProjectModal.DPM2") }}
            </p>
          </div>

          <div class="d-flex flex-row justify-content-between w-100 gap-2">
            <button
              class="btn btn-outline-green-primary rounded-pill w-100"
              data-bs-dismiss="modal"
              aria-label="Close"
              :disabled="loading"
            >
              <div class="ff-inter-var fw-bold fs-8">
                {{ $t("projectManagement.deleteProjectModal.DPM3") }}
              </div>
            </button>

            <button
              class="btn btn-green-primary rounded-pill w-100"
              @click="handleDelete"
            >
              <div v-if="loading">
                <span
                  class="spinner-border spinner-border-sm mt-1"
                  role="status"
                ></span>
              </div>
              <div v-else class="ff-inter-var fw-bold fs-8">
                {{ $t("projectManagement.deleteProjectModal.DPM4") }}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
