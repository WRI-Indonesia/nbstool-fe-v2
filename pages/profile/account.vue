<script lang="ts">
import { Form, ErrorMessage, Field } from "vee-validate";
// eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
import type { SubmissionHandler } from "vee-validate";
import { object } from "yup";
import axios from "axios";
import { Skeleton } from "vue-loading-skeleton";

import type { ProfileFormValues } from "./account";

import { useAuthStore } from "~/store/auth";
import { useProfileQuery } from "~/utils/query-helper";
import { COUNTRY } from "~/utils/country-state";
import { matchPhone } from "~/utils/yup";

export default defineNuxtComponent({
  components: {
    Form,
    ErrorMessage,
    Field,
    Skeleton,
  },
  setup() {
    useHead({
      title: "NbS Tool: Profile - Account",
    });

    const schema = object({
      // birthdate: requiredDate,
      // city: string().required("Please enter city"),
      // country: string().required("Please select a country"),
      // email: requiredEmail,
      // full_name: requiredName,
      // gender: requiredOption,
      // last_name: requiredName,
      // organization: requiredName,
      phone: matchPhone,
      // role: string().required("Please enter role"),
    });

    const queryClient = useQueryClient();
    const auth = useAuthStore();
    const config = useRuntimeConfig();
    const { data, refetch, isPending } = useProfileQuery(config.public.apiUrl);

    const { t } = useI18n();

    const institutionTypes = [
      {
        label: t("auth.signUp.SU8"),
        value: 1,
      },
      { label: t("auth.signUp.SU9"), value: 2 },
      { label: t("auth.signUp.SU10"), value: 3 },
      { label: t("auth.signUp.SU11"), value: 4 },
      { label: t("auth.signUp.SU12"), value: 0 },
    ];

    return {
      schema,
      auth,
      config,
      data,
      refetch,
      queryClient,
      isPending,
      institutionTypes,
    };
  },
  mounted() {
    const router = useRouter();

    if (!this.auth.getData().isLoggedIn) {
      router.push("/project-management");
    }
  },
  data() {
    return {
      isDragging: false,
      files: [] as File[],
      file: null as File | null,
      isHovering: false,
      initialData: {},
      submitting: false,
      otherData: {} as {
        avatar?: string | null;
        permission_policy?: string | null;
      },
    };
  },
  methods: {
    clearUserImageData() {
      const temp = {
        ...this.$data.otherData,
        avatar: null,
      };
      this.$data.otherData = temp;
    },
    onChange() {
      const files = (this.$refs.file as HTMLInputElement).files;

      if (files) {
        this.files = [...files];
        this.file = this.files[0];

        this.clearUserImageData();
      }
    },
    dragover(e: DragEvent) {
      e.preventDefault();
      this.isDragging = true;
    },
    dragleave() {
      this.isDragging = false;
    },
    drop(e: DragEvent) {
      e.preventDefault();

      if (e.dataTransfer?.files) {
        (this.$refs.file as HTMLInputElement).files = e.dataTransfer.files;
        this.onChange();
      }

      this.isDragging = false;
    },
    generateURL(file: File) {
      const fileSrc = URL.createObjectURL(file);
      setTimeout(() => {
        URL.revokeObjectURL(fileSrc);
      }, 1000);
      return fileSrc;
    },
    mouseOver() {
      this.$data.isHovering = true;
    },
    mouseOut() {
      this.$data.isHovering = false;
    },
    clearFiles() {
      if (this.$data.files.length > 0) {
        this.$data.files = [];
        this.$data.file = null;
        (this.$refs.file as HTMLInputElement).files = null;
      } else {
        this.clearUserImageData();
      }
    },
    handleSubmit(values: ProfileFormValues) {
      this.$data.submitting = true;
      const token = this.auth.token ?? sessionStorage.getItem("token");
      const { $toast } = useNuxtApp();

      const body = new FormData();
      body.append("section", "profile");
      body.append("logo", this.$data.files[0]);
      body.append(
        "data",
        JSON.stringify({
          name: values.full_name,
          email: values.email,
          organization_type_id: Number(values.organization_type),
          organization_name: values.organization,
          role: values.role,
          phone: values.phone,
          address: values.address,
          city: values.city,
          country: values.country,
        }),
      );

      axios
        .post(`${this.config.public.apiUrl}/users/account`, body, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          this.queryClient.invalidateQueries({ queryKey: ["profile-data"] });
          $toast.success("All change successfully save");
        })
        .catch((error) => {
          $toast.error(`Failed to save data: ${error.message}`);
        })
        .finally(() => {
          this.$data.submitting = false;
        });
    },
  },

  computed: {
    countryList() {
      return COUNTRY;
    },
    imageExist() {
      return this.$data.file || this.$data.otherData?.avatar;
    },
    loading() {
      return this.isPending;
    },
  },

  watch: {
    data(val) {
      (this.$refs["profile-form"] as typeof Form).resetForm({
        values: {
          full_name: val.name,
          email: val.email,
          organization_type: val.organization_type_id,
          organization: val.organization_name,
          address: val.address,
          phone: val.phone,
          role: val.role,
          city: val.city,
          country: val.country,
        },
      });

      this.$data.otherData = {
        avatar: val.avatar,
        permission_policy: val.permission_policy,
      };
    },
  },
});
</script>

<template>
  <div class="bg-neutral-100 pt-6 pb-4">
    <div class="max-w-lg w-100 mx-auto px-4">
      <div class="d-flex flex-row gap-5 mt-4">
        <div class="col-4">
          <ProfileSide />
        </div>
        <div class="col-8">
          <Form
            ref="profile-form"
            :validation-schema="schema"
            @submit="handleSubmit as SubmissionHandler<ProfileFormValues>"
          >
            <div class="d-flex flex-column gap-4">
              <div class="d-flex flex-row justify-content-between">
                <h4 class="fs-4 fw-semibold text-text-light-base-main">
                  Personal Info
                </h4>
              </div>
              <div class="d-flex flex-row flex-wrap">
                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="full_name"
                  >
                    Full Name
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="full_name"
                    :disabled="submitting"
                    name="full_name"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    placeholder="Full Name"
                  />
                  <ErrorMessage name="full_name" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="role"
                  >
                    Role
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="role"
                    :disabled="submitting"
                    name="role"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    placeholder="Role"
                  />
                  <ErrorMessage name="role" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="email_profile"
                  >
                    Email
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="email_profile"
                    name="email"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    placeholder="Email"
                    disabled
                  />
                  <ErrorMessage name="email" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="phone"
                  >
                    Phone
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="phone"
                    :disabled="submitting"
                    name="phone"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    type="tel"
                    placeholder="Phone"
                  />
                  <ErrorMessage name="phone" class="text-danger fs-9" />
                </div>
              </div>

              <div class="d-flex flex-row justify-content-between">
                <h4 class="fs-4 fw-semibold text-text-light-base-main">
                  Organization Info
                </h4>
              </div>

              <div class="d-flex flex-row flex-wrap">
                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="organization"
                  >
                    Organization Name
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="organization"
                    :disabled="submitting"
                    name="organization"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    placeholder="Organization Name"
                  />
                  <ErrorMessage name="organization" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="organization_type"
                  >
                    Organization Type
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="organization_type"
                    :disabled="submitting"
                    name="organization_type"
                    class="form-select pointer"
                    :class="loading ? 'visually-hidden' : ''"
                    as="select"
                  >
                    <option hidden disabled selected value>
                      -- Select Organization Type
                    </option>
                    <option
                      v-for="institution in institutionTypes"
                      :key="institution.value"
                      :value="institution.value"
                    >
                      {{ institution.label }}
                    </option>
                  </Field>
                  <ErrorMessage name="country" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="country"
                  >
                    Country
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="country"
                    :disabled="submitting"
                    name="country"
                    class="form-select pointer"
                    :class="loading ? 'visually-hidden' : ''"
                    as="select"
                  >
                    <option hidden disabled selected value>
                      - Select Country
                    </option>
                    <option
                      v-for="item in countryList"
                      :key="`country-${item}`"
                      :value="item"
                    >
                      {{ item }}
                    </option>
                  </Field>
                  <ErrorMessage name="country" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="city"
                  >
                    City
                  </label>
                  <Skeleton :loading="loading" height="2em" />
                  <Field
                    id="city"
                    :disabled="submitting"
                    name="city"
                    class="form-control"
                    :class="loading ? 'visually-hidden' : ''"
                    placeholder="City"
                  />
                  <ErrorMessage name="city" class="text-danger fs-9" />
                </div>

                <div class="col-6 pr-3 pb-3">
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120 pointer"
                    for="city"
                  >
                    Address
                  </label>
                  <Skeleton :loading="loading" height="8em" />
                  <Field
                    id="address"
                    :disabled="submitting"
                    as="textarea"
                    name="address"
                    :class="loading ? 'visually-hidden' : ''"
                    class="form-control"
                    placeholder="Organization Address"
                    rows="5"
                  />
                  <ErrorMessage name="address" class="text-danger fs-9" />
                </div>

                <div
                  class="col-6 pr-3 pb-3"
                  @dragover="dragover"
                  @dragleave="dragleave"
                  @drop="drop"
                  @mouseenter="mouseOver"
                  @mouseleave="mouseOut"
                >
                  <div class="position-absolute opacity-0 pointer"></div>
                  <label
                    class="form-label fs-8 fw-medium text-text-light-base-main lh-120"
                  >
                    Organization Logo
                  </label>

                  <Skeleton :loading="loading" height="8em" />
                  <div
                    style="border-style: dashed"
                    class="border-1 border-stroke-light-base rounded-2 dash p-4 d-flex flex-column align-items-center gap-3"
                    :class="`${isDragging && !imageExist ? 'bg-green-lighter' : 'bg-bg-light-base-main'} ${isHovering ? 'darken-light' : ''} ${!imageExist ? 'pointer' : ''} ${loading ? 'visually-hidden' : ''}`"
                  >
                    <div class="d-flex flex-column position-absolute bottom-50">
                      <Icon
                        v-if="isHovering && imageExist && !submitting"
                        name="mdi:clear-circle"
                        class="rounded-circle text-error-300 pointer lighten-hover bg-white"
                        filled
                        style="
                          height: 40px;
                          width: 40px;
                          box-shadow: 0px 1px 2px 0px #1018280a;
                          z-index: 100;
                        "
                        @click="clearFiles"
                      />
                    </div>
                    <img
                      v-if="imageExist"
                      class="preview-img"
                      style="height: auto; width: 200px"
                      :src="
                        file
                          ? generateURL(file)
                          : `data:image/png;base64,${otherData?.avatar}`
                      "
                    />
                    <label v-else for="fileInput" class="w-100 pointer">
                      <div class="d-flex flex-column align-items-center">
                        <input
                          id="fileInput"
                          ref="file"
                          accept=".jpg,.jpeg,.png"
                          type="file"
                          multiple
                          name="file"
                          class="visually-hidden"
                          @change="onChange"
                        />
                        <div
                          class="d-flex flex-column align-items-center gap-3"
                        >
                          <Icon
                            name="material-symbols-light:upload"
                            class="rounded-circle border border-1 border-stroke-light-base mx-auto"
                            filled
                            style="
                              height: 28px;
                              width: 28px;
                              box-shadow: 0px 1px 2px 0px #1018280a;
                            "
                          />
                          <div class="text-center">
                            <span
                              class="fs-9 fw-medium ff-inter text-text-light-base-main"
                            >
                              Drag and Drop or
                              <span class="text-primary-600">
                                choose your file
                              </span>
                              for upload
                            </span>
                            <br />
                            <span
                              class="fs-9 fw-medium ff-inter text-text-light-base-main"
                            >
                              JPG, PNG or SVG
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-grid mb-4 pr-3">
              <button
                type="submit"
                class="btn rounded-3 btn-green-primary btn-block"
                :disabled="submitting"
              >
                <div v-if="submitting">
                  <span
                    class="spinner-border spinner-border-sm mt-1"
                    role="status"
                  ></span>
                </div>
                <div
                  v-else
                  class="d-flex flex-row align-items-center justify-content-center gap-2"
                >
                  <p class="fs-8 fw-medium lh-120">Apply Change</p>
                  <Icon
                    name="prime:check-circle"
                    filled
                    style="height: 28px; width: 28px"
                  />
                </div>
              </button>
            </div>
          </Form>
          <div class="d-flex flex-column gap-4">
            <h4 class="fs-4 fw-semibold text-text-light-base-main mt-3">
              Setting up your account
            </h4>
            <div class="d-flex flex-row align-items-center">
              <div class="col-4">
                <p class="fs-8 fw-medium text-text-light-base-main lh-120">
                  Personal Info
                </p>
              </div>
              <div class="col-8">
                <button
                  type="button"
                  class="btn rounded-3 btn-green-primary d-flex flex-row align-items-center gap-2"
                  data-bs-toggle="modal"
                  data-bs-target="#resetPasswordModal"
                  :disabled="submitting"
                >
                  <p class="fs-8 fw-medium lh-120 py-2">Reset your password</p>
                </button>
              </div>
            </div>
            <div class="d-flex flex-row align-items-center">
              <div class="col-4">
                <p class="fs-8 fw-medium text-text-light-base-main lh-120">
                  Permission Policy
                </p>
              </div>
              <div class="col-8">
                <button
                  type="button"
                  class="btn rounded-3 btn-green-primary d-flex flex-row align-items-center gap-2"
                  data-bs-toggle="modal"
                  data-bs-target="#privacyPolicyModal"
                  :disabled="submitting"
                >
                  <p class="fs-8 fw-medium lh-120 py-2">Open Setting</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ProfilePrivacyPolicyModal />
    <ProfileResetPasswordModal />
  </div>
</template>
