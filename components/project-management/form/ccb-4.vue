<script lang="ts">
import {
  Form as VeeForm,
  ErrorMessage,
  Field,
  GenericObject,
  SubmissionContext,
} from "vee-validate";
import Popper from "vue3-popper";
import { array, object } from "yup";
import axios, { AxiosError } from "axios";

import { config4Arr } from "./config";
import { CCBFormData, CCBSection4Data } from "./ccb";
import { requiredNumber } from "~/utils/yup";

export default defineNuxtComponent({
  props: {
    query: {
      type: Object as PropType<CCBSection4Data | undefined>,
      required: true,
    },
  },
  components: {
    VeeForm,
    ErrorMessage,
    Field,
    Popper,
  },
  setup(props) {
    const query = props.query;

    const initial = {
      ...query,
      proj_village_population: query?.proj_village_population || [{}],
      proj_community_monitoring_threat:
        query?.proj_community_monitoring_threat || [{}],
      proj_community_monitoring_output:
        query?.proj_community_monitoring_output || [{}],
    };

    const schema = object({
      proj_community_information: requiredDescription,
      proj_village_population: array().of(
        object({
          village: requiredName,
          man: requiredNumber,
          woman: requiredNumber,
          total_pop: requiredNumber,
        }),
      ),
      proj_population_ethnicity: requiredDescription,
      proj_population_livelihood: requiredDescription,
      proj_deforestation_threat: requiredDescription,
      proj_community_condition: requiredDescription,
    });

    const config = useRuntimeConfig();

    const queryClient = useQueryClient();

    return { initial, schema, apiUrl: config.public.apiUrl, queryClient };
  },
  data() {
    return {
      conf: config4Arr,
      isExpand1: false,
      isExpand2: false,
      isLoading: false,
      errMessage: null as string | null,
    };
  },
  methods: {
    getFormData(): CCBFormData | undefined {
      return this.queryClient.getQueryData([
        "form-data",
        "CCB",
        this.$route.query.project_id,
      ]);
    },
    onSave(
      values: GenericObject,
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      actions?: SubmissionContext<GenericObject>,
      cbSuccess = () => {},
    ) {
      const data = {
        // session_id: "932166d4-0ef9-4bef-9c86-4b3ced8f42b2",
        session_id: this.$route.query.project_id,
        document_type: "CCB",
        section: "4",
        data: {
          ...values,
        },
      };
      const formData = this.getFormData();

      this.isLoading = true;
      this.errMessage = null;
      return axios
        .post(`${this.apiUrl}/documents/ccb`, data)
        .then(() => {
          if (formData && formData.result) {
            formData.result.section_4 = data.data as CCBSection4Data;
            this.queryClient.setQueryData(
              ["form-data", data.document_type, data.session_id],
              formData,
            );
            this.$toast("Data updated!");
            cbSuccess();
          } else {
            this.errMessage = "Something went wrong in our side";
          }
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
        .finally(() => {
          this.$data.isLoading = false;
        });
    },
  },
  computed: {},
});
</script>

<template>
  <section class="row">
    <VeeForm
      v-slot="{ values }"
      :initial-values="initial"
      class="row"
      @submit="(val) => onSave(val)"
    >
      <div class="col-4 pt-4">
        <ProjectManagementFormSide
          :is-loading="isLoading"
          :err-message="errMessage"
          :on-save="onSave"
          :query="getFormData()?.result.section_1"
          :values="values"
        />
      </div>
      <div class="col-8">
        <div class="p-4 mt-5 pb-0 overflow-y-scroll" style="max-height: 731px">
          <div
            style="color: rgba(63, 66, 84, 1)"
            class="d-flex flex-column gap-2"
          >
            <div
              class="w-100 d-flex flex-row justify-content-between align-items-center p-2 rounded pointer darken-hover-light bg-neutral-100"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target=".form-2-1"
              aria-expanded="false"
              aria-controls="form-2-1"
              @click="
                () => {
                  isExpand1 = !isExpand1;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">
                Without-Project Community Scenario
              </h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand1 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-1 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <!-- <p class="fs-8 text-error-300 fw-medium">
              * Indicates required question
            </p> -->

                <ProjectManagementFormSectionRender :config="conf[0]" />
                <ProjectManagementFormRender :config="conf[1]" />
                <ProjectManagementFormRender :config="conf[2]" />
              </div>
            </div>

            <hr my-1 class="border-black border-1 horizontal-rule" />

            <div
              class="w-100 d-flex flex-row justify-content-between align-items-center p-2 rounded pointer darken-hover-light bg-neutral-100"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target=".form-2-2"
              aria-expanded="false"
              aria-controls="form-2-2"
              @click="
                () => {
                  isExpand2 = !isExpand2;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">
                Community Impact Monitoring
              </h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand2 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-2 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <ProjectManagementFormSectionRender :config="conf[3]" />
              </div>
            </div>

            <hr my-1 class="border-black border-1 horizontal-rule" />

            <ProjectManagementFormSubmitButton
              :is-loading="isLoading"
              :err-message="errMessage"
              :on-save="onSave"
              :query="getFormData()?.result.section_4"
              :values="values"
            />
          </div>
        </div>
      </div>
    </VeeForm>
  </section>
</template>

<style scoped lang="scss">
input {
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

::placeholder {
  color: var(--neutral-500, #a0abc0);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.not-allowed {
  cursor: not-allowed;
}

.prop-item {
  border: 1px dashed #a1a5b7;
}
</style>
