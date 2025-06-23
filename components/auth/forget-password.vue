<script lang="ts">
import { Form as VeeForm, ErrorMessage, Field, useForm } from "vee-validate";
import * as yup from "yup";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "~/store/auth";
import type { ForgetPasswordReqDto } from "~/models/api/auth/forget-password.dto";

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
    const form = useForm<ForgetPasswordReqDto>({
      initialValues: {
        email: "",
      },
      validationSchema: yup.object().shape({
        email: yup
          .string()
          .email(this.t("auth.login.L10"))
          .required(this.t("auth.login.L3")),
      }),
    });
    return {
      isLoading: false,
      errMessage: null as string | null,
      isSuccess: false,
      form,
    };
  },
  methods: {
    onSubmit(e: Event) {
      e.preventDefault();
      this.form.submitForm().then(() => {
        if (Object.keys(this.form.errors).length === 0) {
          this.$data.isLoading = true;
          this.$data.errMessage = null;
          axios
            .post("/nbstool-api/users/account/forgot-password", {
              email: this.form.values.email,
            })
            .then(() => {
              this.$data.isSuccess = true;
              this.$data.errMessage = null;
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
});
</script>

<template>
  <section>
    <div class="all-center flex-column mb-3 gap-1">
      <NbsIconAuthRefresh
        style="width: 35px; height: 35px; margin-bottom: 2px"
        filled
      />
      <h5>{{ $t("auth.forgetPassword.FP1") }}</h5>
    </div>
    <p class="fs-9 fw-light mb-4">
      {{ $t("auth.forgetPassword.FP2") }}
    </p>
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
      <div
        v-if="errMessage"
        class="bg-error-100 rounded-3 px-3 py-2 all-center mb-3 text-error-500"
      >
        <p class="fs-9 fw-light">
          <NbsIconMapTriangleWarning filled class="fs-6" /> {{ errMessage }}
        </p>
      </div>
      <div
        v-else-if="isSuccess"
        class="border-1 border-green-primary border-dot rounded-3 d-flex gap-3 align-items-center bg-neutral-100 px-1 mb-3"
      >
        <NbsIconAuthCheck filled class="fs-0 mt-1" />
        <p class="fs-9 fw-light">
          {{ $t("auth.forgetPassword.FP3") }}
        </p>
      </div>
      <button
        class="btn btn-green-primary btn-sm w-100 rounded-pill d-flex justify-content-center"
        :disabled="isLoading || isSuccess"
        :type="isSuccess ? 'button' : 'submit'"
      >
        <span v-if="!isLoading">{{ $t("auth.forgetPassword.FP4") }}</span>
        <span
          v-else
          class="spinner-border spinner-border-sm mt-1"
          role="status"
        ></span>
      </button>
    </form>
    <div class="fs-8 mt-4">
      <p class="fw-lighter text-center mb-0">
        {{ $t("auth.forgetPassword.FP5") }}
      </p>
      <div class="d-flex justify-content-center">
        <button
          type="button"
          class="border-0 bg-transparent text-decoration-underline text-center fw-bold text-green-darker"
          @click="() => authStore.handleCurrent('SIGN UP')"
        >
          {{ $t("auth.forgetPassword.FP6") }}
        </button>
      </div>
    </div>
  </section>
</template>
