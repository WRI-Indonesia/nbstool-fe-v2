<script lang="ts">
import {
  Form as VeeForm,
  ErrorMessage,
  Field,
  GenericObject,
  SubmissionContext,
} from "vee-validate";

import Popper from "vue3-popper";

import { object } from "yup";
import axios, { AxiosError } from "axios";

import type { CCBFormData, CCBSection1Data } from "./ccb";

import { configArr } from "./config";
import { COUNTRY, PROVINCE_OBJECT, COUNTRY_PHONE } from "~/utils/country-state";

export default defineNuxtComponent({
  props: {
    query: {
      type: Object as PropType<CCBSection1Data | undefined>,
      required: true,
    },
  },
  components: {
    ErrorMessage,
    Field,
    Popper,
    VeeForm,
  },
  setup(props) {
    const query = props.query;

    const initial = {
      ...query,
      project_proponent: query?.project_proponent || [{}],
    };

    const schema = object({
      // project_proponent: array().of(
      //   object({
      //     org_name: requiredName,
      //     contact_name: requiredName,
      //     email: requiredEmail,
      //     phone: requiredPhone,
      //     extension: string().required("Please select extension number"),
      //   }),
      // ),
      // project_name: requiredName,
      // doc_version: string().required("Please enter version number"),
      // doc_issued: requiredDate,
      // project_country: string(),
      // project_province: string().when("project_country", {
      //   is: (val: string) => val && PROVINCE_OBJECT[val].length === 0,
      //   then: (schema) => schema.nullable(),
      //   otherwise: (schema) => schema.required("Please select location"),
      // }),
      // validation_org_name: requiredName,
      // validation_contact_name: requiredName,
      // validation_email: requiredEmail,
      // validation_phone: requiredPhone,
      // validation_extension: string().required("Please select extension number"),
      // project_start: requiredDate,
      // project_end: requiredDate,
      // ghg_start: requiredDate,
      // ghg_end: requiredDate,
    });

    const config = useRuntimeConfig();

    const queryClient = useQueryClient();

    return { initial, schema, apiUrl: config.public.apiUrl, queryClient };
  },
  data() {
    const query = this.$props.query;
    return {
      country: (query?.project_country ?? "") as string | null,
      province: (query?.project_province ?? "") as string | null,
      conf: configArr,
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
        session_id: this.$route.query.project_id,
        document_type: "CCB",
        section: "1",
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
            formData.result.section_1 = data.data as CCBSection1Data;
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
      const { country } = this.$data;
      if (!country) return [];
      // if (!country || !this.isCountryValid(country)) return [];

      return PROVINCE_OBJECT[country];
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
          <!-- @invalid-submit="handleInvalid" -->
          <div
            style="color: rgba(63, 66, 84, 1)"
            class="d-flex flex-column gap-5"
          >
            <h5 class="text-neutral-700 fw-semibold">
              Fill in the form to generate the document
            </h5>
            <!-- <p class="fs-8 text-error-300 fw-medium">
          * Indicates required question
        </p> -->
            <ProjectManagementFormRender :config="conf[0]" />
            <ProjectManagementFormRender :config="conf[1]" />
            <ProjectManagementFormRender :config="conf[2]" />

            <ProjectManagementFormRender
              :config="{
                ...conf[3],
                country_value: country,
                country_input_callback: (event: Event) => {
                  province = '';
                  country = (event?.target as HTMLInputElement).value;
                },
                country_list: countryList,
                province_list: provinceList,
              }"
            />

            <ProjectManagementFormRender v-slot="{ index }" :config="conf[4]">
              <ProjectManagementFormOrgForm
                :config="{
                  ...conf[4],
                  org_id: `${conf[4].id}[${index}].${conf[4].org_id}`,
                  contact_id: `${conf[4].id}[${index}].${conf[4].contact_id}`,
                  email_id: `${conf[4].id}[${index}].${conf[4].email_id}`,
                  phone_id: `${conf[4].id}[${index}].${conf[4].phone_id}`,
                  extension_id: `${conf[4].id}[${index}].${conf[4].extension_id}`,
                }"
              />
            </ProjectManagementFormRender>

            <div class="d-flex flex-row gap-4">
              <label class="text-neutral-900 fs-8 fw-medium lh-145 col-4">
                Who is the validation body?
              </label>
              <div class="col d-flex flex-column gap-3">
                <ProjectManagementFormOrgForm :config="conf[5]" />
              </div>
            </div>

            <ProjectManagementFormRender :config="conf[6]" />

            <ProjectManagementFormRender :config="conf[7]" />

            <ProjectManagementFormSubmitButton
              :is-loading="isLoading"
              :err-message="errMessage"
              :on-save="onSave"
              :query="getFormData()?.result.section_1"
              :values="values"
            />
          </div>
        </div>
      </div>
    </VeeForm>
  </section>
</template>

<style scoped lang="scss">
.not-allowed {
  cursor: not-allowed;
}

.prop-item {
  border: 1px dashed #a1a5b7;
}
</style>
