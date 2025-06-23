<script lang="ts">
import { Form, ErrorMessage, Field } from "vee-validate";
import axios from "axios";

import { useAuthStore } from "~/store/auth";
import { useProfileQuery } from "~/utils/query-helper";
export default defineNuxtComponent({
  components: {
    Form,
    ErrorMessage,
    Field,
  },
  setup() {
    const auth = useAuthStore();
    const config = useRuntimeConfig();
    const { data, isFetching, isFetched, refetch } = useProfileQuery(
      config.public.apiUrl,
      auth.getData().token,
    );

    if (data?.permission_policy) {
      this.$data.initialData = {
        permission_policy: data.permission_policy,
      };
    }

    return { config, auth, data, isFetching, isFetched, refetch };
  },
  data() {
    return {
      initialData: {
        permission_policy: null,
      },
      submitting: false,
    };
  },
  watch: {
    data(val) {
      this.$refs["privacy-form"].resetForm({
        values: {
          permission_policy: val.permission_policy,
        },
      });
    },
  },
  methods: {
    savePermission(values: { permission_policy: number | null }) {
      const { $toast } = useNuxtApp();

      this.$data.submitting = true;

      const body = new FormData();
      body.append("section", "privacy");
      body.append(
        "data",
        JSON.stringify({
          permissionPolicy: values.permission_policy,
        }),
      );

      axios
        .post(`${this.config.public.apiUrl}/users/account`, body, {
          headers: {
            Authorization: `Bearer ${this.auth.getData().token}`,
          },
        })
        .then(() => {
          $toast.success("All change successfully save");

          this.$data.submitting = false;
          document.getElementById("privacyPolicyModalCancel")?.click();
        })
        .finally(() => {
          this.$data.submitting = false;
        });
    },
  },
});
</script>

<template>
  <div id="privacyPolicyModal" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div
        class="modal-content px-4 pt-6 pb-4 rounded-5 d-flex flex-column align-items-center gap-5"
      >
        <div class="text-center">
          <Icon name="teenyicons:lock-outline" class="mb-4" size="43px" />
          <h3 class="fw-medium text-black mb-3">Permission Policy</h3>
          <p class="fs-9 fw-regular text-neutral-800">
            In order to run this feature and functionality, you need to allow
            NbS tool to save and share your data.
          </p>
        </div>

        <div class="w-100 text-start">
          <p class="fs-8 fw-medium text-neutral-800 mb-3">
            Please select the permission policy below:
          </p>
          <Form
            ref="privacy-form"
            :initial-values="initialData"
            @submit="savePermission"
          >
            <div class="d-flex flex-column gap-3 mb-5">
              <div class="d-flex flex-row">
                <Field
                  id="permissionPolicyItem1"
                  type="radio"
                  class="form-check-input mt-0 mr-2 pointer"
                  name="permission_policy"
                  :value="1"
                />
                <label
                  for="permissionPolicyItem1"
                  class="fs-9 fw-medium form-check-label pointer text-neutral-800"
                >
                  Do not allow NbS Tool to save the project data
                </label>
              </div>
              <div class="d-flex flex-row">
                <Field
                  id="permissionPolicyItem2"
                  type="radio"
                  class="form-check-input mt-0 mr-2 pointer"
                  name="permission_policy"
                  :value="2"
                />
                <label
                  for="permissionPolicyItem2"
                  class="fs-9 fw-medium form-check-label pointer text-neutral-800"
                >
                  Allow NbS Tool to save the project data
                </label>
              </div>
              <div class="d-flex flex-row">
                <Field
                  id="permissionPolicyItem3"
                  type="radio"
                  class="form-check-input mt-0 mr-2 pointer"
                  name="permission_policy"
                  :value="3"
                />
                <label
                  for="permissionPolicyItem3"
                  class="fs-9 fw-medium form-check-label pointer text-neutral-800"
                >
                  Allow NbS Tool to save the project data and share it with the
                  other parties
                </label>
              </div>
            </div>

            <div class="d-flex flex-row gap-2">
              <div class="d-flex flex-column align-items-center w-100">
                <button
                  id="privacyPolicyModalCancel"
                  type="button"
                  class="btn btn-error-300 rounded-pill w-100"
                  data-bs-toggle="modal"
                  data-bs-dismiss="modal"
                  data-bs-target="#privacyPolicyModal"
                >
                  Cancel
                </button>
              </div>
              <div class="d-flex flex-column align-items-center w-100">
                <button
                  type="submit"
                  class="btn btn-green-primary rounded-pill w-100"
                  :disabled="submitting"
                >
                  <div v-if="submitting">
                    <span
                      class="spinner-border spinner-border-sm mt-1"
                      role="status"
                    ></span>
                  </div>

                  <div v-else>Save</div>
                </button>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss">
#privacyPolicyModal {
  .form-check-input:checked {
    background-color: rgba(7, 127, 104, 1);
    border-color: rgba(7, 127, 104, 1);
  }
}
</style>
