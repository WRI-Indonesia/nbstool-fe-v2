<script lang="ts">
import { Form, ErrorMessage, Field, useForm } from "vee-validate";
import axios, { AxiosError } from "axios";
import * as yup from "yup";
import { PropType } from "vue";
import type {
  IProject,
  IUpdateProjectName,
} from "~/components/project-management/models";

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
    const queryClient = useQueryClient();

    const config = useRuntimeConfig();
    const { data } = useProjectListQuery(config.public.apiUrl);

    const form = useForm<IUpdateProjectName>({
      initialValues: {
        name: "",
      },
      validationSchema: yup.object().shape({
        name: yup.string().required("Name can`t be empty"),
      }),
    });

    return {
      form,
      config,
      data,
      queryClient,
    };
  },
  data() {
    return {
      isLoading: false,
      errMessage: null as null | string,
    };
  },
  methods: {
    closeModal() {
      const btn = document.getElementById("editProjectModalCloseButton");
      if (btn) btn.click();
    },
    onSubmit(e: Event) {
      e.preventDefault();

      const { $toast } = useNuxtApp();

      this.form.submitForm().then(() => {
        if (
          Object.keys(this.form.errors.value).length === 0 &&
          this.currentProject?.project_id
        ) {
          this.$data.isLoading = true;
          this.$data.errMessage = null;
          axios
            .put(`${this.config.public.apiUrl}/projects`, {
              project_name: this.form.values.name,
              project_id: this.currentProject.project_id,
            })
            .then(() => {
              $toast.success("Success update!");
              this.$data.errMessage = null;
              this.queryClient.invalidateQueries({
                queryKey: ["project-list"],
              });
              this.resetProject();
              this.closeModal();
            })
            .catch(
              (
                err: AxiosError<{
                  detail?: string;
                  error?: string;
                  message?: string;
                }>,
              ) => {
                this.$data.errMessage =
                  err?.response?.data?.detail ??
                  err?.response?.data?.error ??
                  err?.response?.data?.message ??
                  "Something went wrong in our side";
              },
            )
            .finally(() => (this.$data.isLoading = false));
        }
      });
    },
  },
  watch: {
    currentProject() {
      if (this.currentProject) {
        this.form.setValues({ name: this.currentProject?.project_name ?? "" });
      }
    },
  },
});
</script>

<template>
  <div id="editProjectModal" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content p-3 px-4 rounded-4">
        <div class="modal-header p-1 border-0">
          <h5 class="modal-title fs-7 ff-inter-var fw-semibold">
            {{ $t("projectManagement.editProjectModal.EDM1") }}
          </h5>
          <button
            id="editProjectModalCloseButton"
            type="button"
            class="btn-close fs-7"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div class="w-100">
          <form @submit="onSubmit">
            <div class="mb-3">
              <label for="name" class="fs-8">{{
                $t("projectManagement.editProjectModal.EDM2")
              }}</label>
              <br />
              <Field
                id="name"
                name="name"
                :placeholder="$t('projectManagement.editProjectModal.EDM3')"
                class="form-control form-control-sm"
                autocomplete="false"
                :disabled="isLoading"
              />
              <ErrorMessage name="email" class="text-danger fs-9" />
            </div>
            <div
              v-if="errMessage"
              class="bg-error-100 rounded-3 px-3 py-2 all-center mb-3 text-error-500"
            >
              <p class="fs-9 fw-light">
                <NbsIconMapTriangleWarning filled class="fs-6" />
                {{ errMessage }}
              </p>
            </div>
            <button
              class="btn btn-green-primary btn-sm w-100 rounded-pill d-flex justify-content-center"
              :disabled="isLoading"
              type="submit"
            >
              <span v-if="!isLoading">{{
                $t("projectManagement.editProjectModal.EDM4")
              }}</span>
              <span
                v-else
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
