<script lang="ts">
import { Form as VeeForm, ErrorMessage, Field, useForm } from "vee-validate";
import * as yup from "yup";
import axios, { AxiosError, AxiosResponse } from "axios";
import type { LoginReqDto } from "~/models/api/auth/login.dto";
import { useAuthStore } from "@/store/auth";
import { IAuthRes } from "~/components/auth/models";

export default defineNuxtComponent({
  components: {
    VeeForm,
    ErrorMessage,
    Field,
  },
  setup() {
    const authStore = useAuthStore();
    const { t } = useI18n();

    return {
      authStore,
      t,
    };
  },
  data() {
    const form = useForm<LoginReqDto>({
      initialValues: {
        email: "",
        password: "",
      },
      validationSchema: yup.object().shape({
        email: yup
          .string()
          .email(this.t("auth.login.L10"))
          .required(this.t("auth.login.L3")),
        password: yup.string().required(this.t("auth.login.L5")),
      }),
    });
    return {
      isLoading: false,
      errMessage: null as string | null,
      isVerified: false,
      form,
    };
  },
  mounted() {
    const recaptchaScript = document.createElement("script");
    recaptchaScript.setAttribute(
      "src",
      "https://www.google.com/recaptcha/api.js",
    );
    document.head.appendChild(recaptchaScript);
  },
  methods: {
    onSubmit(e: Event) {
      e.preventDefault();
      this.form.submitForm().then(() => {
        if (!this.$data.isVerified) {
          this.form.setErrors({
            captcha: "Please verify that you are not a robot",
          });
          return;
        }
        if (Object.keys(this.form.errors).length === 0) {
          this.$data.isLoading = true;
          this.$data.errMessage = null;
          axios
            .post("/nbstool-api/users/account/login", this.form.values)
            .then((res: AxiosResponse<IAuthRes>) => {
              this.authStore.onLogin(
                res.data.access_token,
                res.data.refresh_token,
                this.form.values.email,
                res.data.user_id.toString(),
              );

              this.form.resetForm();
              this.authStore.handleCurrent("EMPTY");
              // in case it from reset-password
              if (this.$route.path.includes("/auth")) {
                navigateTo("/");
              }
            })
            .catch(
              (
                err: AxiosError<{
                  detail?: string;
                  error?: string;
                  message?: string;
                  status?: string;
                }>,
              ) => {
                this.$data.errMessage =
                  err?.response?.data?.detail ??
                  err?.response?.data?.error ??
                  err?.response?.data?.message ??
                  "Something went wrong in our side";

                if (
                  err?.response?.status === 401 &&
                  err?.response?.data?.status === "unverified"
                ) {
                  this.authStore.$patch({ email: this.form.values.email });
                  this.authStore.handleCurrent("VERIFY ACCOUNT");
                }
              },
            )
            .finally(() => {
              this.$data.isLoading = false;
            });
        }
      });
    },
    recaptchaCallback() {
      this.$data.isVerified = true;
    },
    recaptchaExpiredCallback() {
      this.form.setErrors({
        captcha: "Captcha expired, please try again",
      });
      this.$data.isVerified = false;
    },
    recaptchaErrorCallback() {
      this.form.setErrors({
        captcha: "Captcha error, please try again",
      });
      this.$data.isVerified = false;
    },
  },
});
</script>

<template>
  <section>
    <h5 class="text-center mb-4">
      {{ $t("headerFooter.H4") }}
      <NbsIconAuthLogin style="width: 35px; height: 35px; margin-bottom: 2px" />
    </h5>
    <form @submit="onSubmit">
      <div class="mb-3">
        <label for="email" class="fs-8">
          {{ $t("auth.login.L1") }}
        </label>
        <br />
        <Field
          id="email"
          name="email"
          type="email"
          :placeholder="$t('auth.login.L2') + '@mail.com'"
          class="form-control form-control-sm"
          autocomplete="email"
          :disabled="isLoading"
        />
        <ErrorMessage name="email" class="text-danger fs-9" />
      </div>
      <div class="mb-3">
        <label for="password" class="fs-8">
          {{ $t("auth.login.L4") }}
        </label>
        <br />
        <Field
          id="password"
          name="password"
          placeholder="********"
          type="password"
          class="form-control form-control-sm"
          autocomplete="current-password"
          :disabled="isLoading"
        />
        <ErrorMessage name="password" class="text-danger fs-9" />
      </div>

      <div class="mb-3">
        <AuthRecaptcha
          :recaptcha-callback="recaptchaCallback"
          :recaptcha-expired-callback="recaptchaExpiredCallback"
          :recaptcha-error-callback="recaptchaErrorCallback"
        />
      </div>

      <div
        v-if="errMessage"
        class="bg-error-100 rounded-3 px-3 py-2 all-center mb-3 text-error-500"
      >
        <p class="fs-9 fw-light">
          <NbsIconMapTriangleWarning filled class="fs-6" /> {{ errMessage }}
        </p>
      </div>

      <!-- FORGET PASSWORD -->
      <button
        type="button"
        class="border-0 bg-transparent fw-bold text-green-darker fs-8 mb-4"
        @click="() => authStore.handleCurrent('FORGET PASSWORD')"
      >
        {{ $t("auth.login.L6") }}
      </button>

      <button
        class="btn btn-sm btn-green-primary w-100 rounded-pill d-flex justify-content-center"
        :disabled="isLoading"
        type="submit"
      >
        <span v-if="!isLoading">{{ $t("auth.login.L7") }}</span>
        <span
          v-else
          class="spinner-border spinner-border-sm mt-1"
          role="status"
        ></span>
      </button>
    </form>
    <div class="fs-8 mt-4">
      <p class="fw-lighter text-center mb-0">{{ $t("auth.login.L8") }}</p>
      <div class="d-flex justify-content-center">
        <button
          type="button"
          class="border-0 bg-transparent text-decoration-underline text-center fw-bold text-green-darker"
          @click="() => authStore.handleCurrent('SIGN UP')"
        >
          {{ $t("auth.login.L9") }}
        </button>
      </div>
    </div>
  </section>
</template>
