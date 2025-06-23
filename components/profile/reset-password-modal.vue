<script lang="ts">
import { Form, ErrorMessage, Field } from "vee-validate";
import { object } from "yup";
import axios from "axios";

import { requiredEmail } from "~/utils/yup";

export default defineNuxtComponent({
  components: {
    Form,
    ErrorMessage,
    Field,
  },
  setup() {
    const schema = object({
      email: requiredEmail,
    });

    const config = useRuntimeConfig();

    return { schema, config };
  },
  data() {
    return {
      loading: false,
      submitted: false,
      timeLeftSecond: 0 as number,
      interval: null,
    };
  },
  methods: {
    startCountdown() {
      if (this.$data.timeLeftSecond === 0) {
        this.$data.timeLeftSecond = 300;
        this.$data.interval = setInterval(() => {
          this.$data.timeLeftSecond = this.$data.timeLeftSecond - 1;
        }, 1000);
      }
    },
    savePermission(values: { email: string }) {
      this.$data.loading = true;

      axios
        .post(`${this.config.public.apiUrl}/users/account/forgot-password`, {
          email: values.email,
        })
        .then(() => {
          this.$data.submitted = true;
          this.startCountdown();
        })
        .catch((error) => {
          alert(`Error resetting password: ${error.message}`);
        })
        .finally(() => {
          this.$data.loading = false;
        });
    },
  },
  watch: {
    timeLeftSecond(val: number) {
      if (val === 0) clearInterval(this.$data.interval);
    },
  },
});
</script>

<template>
  <div id="resetPasswordModal" class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content p-3 rounded-5">
        <div
          class="d-flex flex-column align-items-center gap-4 position-relative px-5 py-5"
        >
          <Icon
            name="ic:baseline-clear"
            class="position-absolute top-0 end-0 rounded-circle darken-hover-light pointer bg-white"
            size="24px"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
          <div class="text-center">
            <Icon name="grommet-icons:power-cycle" class="mb-4" size="43px" />
            <h3 class="fw-medium text-black mb-3">Reset Password</h3>
            <p class="fs-9 fw-regular text-neutral-800">
              To set up your password, you need to get the link confirmation
              that will be sent into you registered email.
            </p>
          </div>

          <div class="w-100 text-start">
            <Form :validation-schema="schema" @submit="savePermission">
              <div class="mb-5" :class="submitted ? 'visually-hidden' : ''">
                <label
                  for="resetPasswordEmail"
                  class="fs-8 fw-medium text-primary-800 form-label"
                >
                  Email
                </label>
                <Field
                  id="resetPasswordEmail"
                  name="email"
                  class="form-control"
                  placeholder="yourmail@mail.com"
                />
                <ErrorMessage name="email" class="text-danger fs-9" />
              </div>

              <div
                class="mb-4 p-3 bg-primary-50 rounded-3 border-1 border-dashed border-green-primary d-flex flex-row align-items-center gap-2 fade-in-image"
                :class="submitted ? '' : 'visually-hidden'"
              >
                <div>
                  <Icon name="prime:check-circle" class="" size="40px" />
                </div>
                <p class="fs-9 fw-regular text-primary-800">
                  We have sent a link into your email account. If you don’t find
                  one, please check on your spam or junk folder.
                </p>
              </div>

              <div class="d-flex flex-column align-items-center w-100">
                <button
                  type="submit"
                  class="btn btn-green-primary rounded-pill w-100"
                  :class="submitted ? 'visually-hidden' : ''"
                  :disabled="timeLeftSecond > 0 || loading"
                >
                  <div v-if="loading">
                    <span
                      class="spinner-border spinner-border-sm mt-1"
                      role="status"
                    ></span>
                  </div>
                  <div v-else>Send Link</div>
                </button>
              </div>
              <div
                class="text-center fade-in-image"
                :class="submitted ? '' : 'visually-hidden'"
              >
                <button
                  type="submit"
                  class="fs-9 btn btn-link text-primary-800 text-decoration-none"
                  :class="timeLeftSecond <= 0 ? '' : 'visually-hidden'"
                >
                  <div v-if="loading">
                    <span
                      class="spinner-border spinner-border-sm mt-1"
                      role="status"
                    ></span>
                  </div>

                  <div v-else class="hover-underline">Re-send the link</div>
                </button>
                <p
                  class="fs-8 fw-medium text-black"
                  :class="timeLeftSecond > 0 ? '' : 'visually-hidden'"
                >
                  {{
                    `${String(parseInt(timeLeftSecond / 60, 10)).padStart(2, "0")}:${String(parseInt(timeLeftSecond % 60, 10)).padStart(2, "0")}`
                  }}
                </p>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss">
#resetPasswordModal {
  .form-check-input:checked {
    background-color: rgba(7, 127, 104, 1);
    border-color: rgba(7, 127, 104, 1);
  }

  .hover-underline:hover {
    text-decoration: underline !important;
  }
}
</style>
