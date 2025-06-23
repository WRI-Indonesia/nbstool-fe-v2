<script lang="ts">
import {
  Form as VeeForm,
  ErrorMessage,
  Field,
  GenericObject,
  SubmissionContext,
} from "vee-validate";
import Popper from "vue3-popper";
import { mixed, object, string } from "yup";
import axios, { AxiosError } from "axios";

import { CCBFormData, CCBSection2Data } from "./ccb";
import { config2Arr } from "./config";
import { COUNTRY, PROVINCE_OBJECT, COUNTRY_PHONE } from "~/utils/country-state";
import {
  requiredDescription,
  requiredOption,
  requiredNumber,
} from "~/utils/yup";

export default defineNuxtComponent({
  props: {
    query: {
      type: Object as PropType<CCBSection2Data | undefined>,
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
      project_proponent: query?.project_proponent || [{}],
      entities: query?.entities || [{}],
      proj_forest_type: query?.proj_forest_type || [{}],
      stakeholder_iterable: query?.stakeholder_iterable || [{}],
      team_member_iterable: query?.team_member_iterable || [{}],
      regulation_iterable: query?.regulation_iterable || [{}],
      illegal_iterable: query?.illegal_iterable || [{}],
      national_regulation_iterable: query?.national_regulation_iterable || [{}],
      provincial_regulation_iterable: query?.provincial_regulation_iterable || [
        {},
      ],
      district_regulation_iterable: query?.district_regulation_iterable || [{}],
      emission_reduction: query?.emission_reduction || [null, null, null],
      "emission_reduction-number": query?.["emission_reduction-number"] ?? 3,
    };

    const schema = object({
      proj_location_textarea: requiredDescription,
      proj_license_textarea: requiredDescription,
      proj_prior_condition_textarea: requiredDescription,
      proj_climate_objective: requiredDescription,
      proj_community_objective: requiredDescription,
      proj_biodiversity_objective: requiredDescription,
      proj_scale: requiredOption,
      location_description_textarea: requiredDescription,
      climate_description_textarea: requiredDescription,
      plant_description_textarea: requiredDescription,
      legal_type: requiredOption,
      legal_permission: string().when("legal_type", {
        is: (val: string) => !!val && val !== "Other",
        then: (schema) => schema.required("Please select an option"),
      }),
      legal_other: string().when("legal_type", {
        is: (val: string) => val === "Other",
        then: (schema) => schema.required("Please enter a description"),
      }),
      household: requiredNumber,
      children_male_id: requiredNumber,
      children_female_id: requiredNumber,
      teenager_male_id: requiredNumber,
      teenager_female_id: requiredNumber,
      adult_male_id: requiredNumber,
      adult_female_id: requiredNumber,
      elder_male_id: requiredNumber,
      elder_female_id: requiredNumber,
      ethnicity_description_textarea: requiredDescription,
      project_zone: mixed().required("Please upload a file"),
      project_zone_description_textarea: requiredDescription,
      without_project_textarea: requiredDescription,
      meetings_type: string().required("Please select an option"),
      meetings_type_other: string().when("meetings_type", {
        is: (val: string) => val === "Other",
        then: (schema) => schema.required("Please enter a description"),
      }),
      tools_type: string().required("Please select an option"),
      tools_type_other: string().when("tools_type", {
        is: (val: string) => val === "Other",
        then: (schema) => schema.required("Please enter a description"),
      }),
    });

    const config = useRuntimeConfig();

    const queryClient = useQueryClient();

    return { initial, schema, apiUrl: config.public.apiUrl, queryClient };
  },
  data() {
    const query = this.$props.query;
    return {
      /** For future releases, location picker */
      country: "" as string | null,
      province: "" as string | null,
      conf: config2Arr,
      legalType: (query?.legal_type ?? "") as string | null,
      legalPermission: (query?.legal_permission ?? "") as string | null,
      yearArray: [2023, 2024, 2025],
      isExpand1: false,
      isExpand2: false,
      isExpand3: false,
      isExpand4: false,
      isExpand5: false,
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
      actions?: SubmissionContext<GenericObject>,
      cbSuccess = () => {},
    ) {
      actions?.setFieldValue(
        "emission_reduction-number",
        values.emission_reduction?.length,
      );

      const data = {
        // session_id: "932166d4-0ef9-4bef-9c86-4b3ced8f42b2",
        session_id: this.$route.query.project_id,
        document_type: "CCB",
        section: "2",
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
            formData.result.section_2 = data.data as CCBSection2Data;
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
  computed: {
    countryList() {
      return COUNTRY;
    },
    countryPhoneList() {
      return COUNTRY_PHONE;
    },
    provinceList(): string[] {
      if (!this.$data.country) return [];
      return PROVINCE_OBJECT[this.$data.country];
    },
    legalTypeList() {
      return [
        {
          label: "Indonesia Social Forestry",
          value: "Indonesia Social Forestry",
        },
        {
          label: "Indonesia IUPHH - Forest Concession",
          value: "Indonesia IUPHH - Forest Concession",
        },
        {
          label: "Other",
          value: "Other",
        },
      ];
    },
    legalPermissionList(): { label: string; value: string }[] {
      const arr: Record<string, { label: string; value: string }[]> = {
        "Indonesia Social Forestry": [
          {
            label: "Village Forest (Hutan Desa)",
            value: "Village Forest (Hutan Desa)",
          },
          {
            label: "Community Forestry (Hutan Kemasyarakatan)",
            value: "Community Forestry (Hutan Kemasyarakatan)",
          },
          {
            label:
              "Customary Forest/ Community Forest (Hutan adat/ Hutan Rakyat)",
            value:
              "Customary Forest/ Community Forest (Hutan adat/ Hutan Rakyat)",
          },
          {
            label: "Community Plantation Forest (Hutan Tanaman Rakyat)",
            value: "Community Plantation Forest (Hutan Tanaman Rakyat)",
          },
          {
            label: "Forestry Partnership (Kemitraan Kehutanan)",
            value: "Forestry Partnership (Kemitraan Kehutanan)",
          },
        ],
        "Indonesia IUPHH - Forest Concession": [
          {
            label: "IUPHHK- HA (Logging Concession",
            value: "IUPHHK- HA (Logging Concession",
          },
          {
            label: "IUPHHK-HTI (Forest Plantation Concession)",
            value: "IUPHHK-HTI (Forest Plantation Concession)",
          },
          {
            label: "IUPHHK- RE (Ecosystem Restoration Concession)",
            value: "IUPHHK- RE (Ecosystem Restoration Concession)",
          },
        ],
      };
      if (!this.$data.legalType) return [];
      return arr[this.$data.legalType];
    },
    customInput() {
      return [
        {
          legal_type: this.$data.legalType,
          legal_type_list: this.legalTypeList,
          legal_permission: this.$data.legalPermission,
          legal_permission_list: this.legalPermissionList,
          legal_type_input_callback: (event: Event) => {
            this.$data.legalPermission = "";
            this.$data.legalType = (event.target as HTMLInputElement).value;
          },
        },
        {
          yearArray: this.$data.yearArray,
          onButtonClick: () => {
            this.$data.yearArray.push(
              (this.$data.yearArray?.[this.$data.yearArray.length - 1] ||
                2023) + 1,
            );
          },
        },
      ];
    },
  },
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
              data-bs-target=".form-2-2-1"
              aria-expanded="false"
              aria-controls="form-2-2-1"
              @click="
                () => {
                  isExpand1 = !isExpand1;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">
                Project Goals, Design, and Long-Term Viability
              </h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand1 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-2-1 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <p class="fs-8 text-error-300 fw-medium">
                  * Indicates required question
                </p>

                <ProjectManagementFormSectionRender :config="conf[0]" />

                <ProjectManagementFormRender :config="conf[1]" />

                <ProjectManagementFormRender
                  v-slot="{ index }"
                  :config="conf[2]"
                >
                  <ProjectManagementFormOrgForm
                    :config="{
                      ...conf[2],
                      org_id: `${conf[2].id}[${index}].${conf[2].org_id}`,
                      contact_id: `${conf[2].id}[${index}].${conf[2].contact_id}`,
                      email_id: `${conf[2].id}[${index}].${conf[2].email_id}`,
                      phone_id: `${conf[2].id}[${index}].${conf[2].phone_id}`,
                      extension_id: `${conf[2].id}[${index}].${conf[2].extension_id}`,
                    }"
                  />
                </ProjectManagementFormRender>

                <ProjectManagementFormSectionRender :config="conf[3]" />
                <ProjectManagementFormSectionRender
                  :config="conf[4]"
                  :custom="customInput"
                />
                <ProjectManagementFormSectionRender :config="conf[5]" />
                <ProjectManagementFormRender :config="conf[6]" />
                <ProjectManagementFormSectionRender
                  :config="conf[7]"
                  :custom="customInput"
                />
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
                Without-project Land Use Scenario and Additionality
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
                <ProjectManagementFormRender :config="conf[8]" />
              </div>
            </div>

            <hr my-1 class="border-black border-1 horizontal-rule" />

            <div
              class="w-100 d-flex flex-row justify-content-between align-items-center p-2 rounded pointer darken-hover-light bg-neutral-100"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target=".form-2-3"
              aria-expanded="false"
              aria-controls="form-2-3"
              @click="
                () => {
                  isExpand3 = !isExpand3;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">
                Stakeholder Engagement
              </h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand3 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-3 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <ProjectManagementFormSectionRender :config="conf[9]" />
              </div>
            </div>

            <hr my-1 class="border-black border-1 horizontal-rule" />

            <div
              class="w-100 d-flex flex-row justify-content-between align-items-center p-2 rounded pointer darken-hover-light bg-neutral-100"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target=".form-2-4"
              aria-expanded="false"
              aria-controls="form-2-4"
              @click="
                () => {
                  isExpand4 = !isExpand4;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">Management Capacity</h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand4 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-4 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <ProjectManagementFormRender :config="conf[10]" />
              </div>
            </div>

            <hr my-1 class="border-black border-1 horizontal-rule" />

            <div
              class="w-100 d-flex flex-row justify-content-between align-items-center p-2 rounded pointer darken-hover-light bg-neutral-100"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target=".form-2-5"
              aria-expanded="false"
              aria-controls="form-2-5"
              @click="
                () => {
                  isExpand5 = !isExpand5;
                }
              "
            >
              <h5 class="text-neutral-700 fw-semibold">
                Legal Status and Property Rights
              </h5>
              <Icon
                name="mdi:chevron-down"
                class="fs-5"
                size="26px"
                :class="!isExpand5 ? 'chevron' : 'rotate-chevron'"
              />
            </div>
            <div class="form-2-5 collapse">
              <div class="d-flex flex-column gap-5 my-4">
                <ProjectManagementFormRender :config="conf[11]" />
                <ProjectManagementFormRender :config="conf[12]" />
                <ProjectManagementFormSectionRender :config="conf[13]" />
                <ProjectManagementFormRender :config="conf[14]" />
                <ProjectManagementFormSectionRender :config="conf[15]" />
                <ProjectManagementFormSectionRender :config="conf[16]" />
                <ProjectManagementFormSectionRender :config="conf[17]" />
              </div>
            </div>

            <ProjectManagementFormSubmitButton
              :is-loading="isLoading"
              :err-message="errMessage"
              :on-save="onSave"
              :query="getFormData()?.result.section_2"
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
