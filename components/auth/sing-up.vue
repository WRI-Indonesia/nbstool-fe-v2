<script lang="ts">
import { Form as VeeForm, ErrorMessage, Field, useForm } from "vee-validate";
import * as yup from "yup";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "~/store/auth";
import type { SignUpReqDto } from "~/models/api/auth/sign-up.dto";

export default defineNuxtComponent({
  components: {
    VeeForm,
    ErrorMessage,
    Field,
  },
  setup() {
    const auth = useAuthStore();
    const { t } = useI18n();

    return {
      auth,
      t,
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
  data() {
    const form = useForm<SignUpReqDto & { permissionPolicy: string }>({
      initialValues: {
        email: "",
        organizationName: "",
        name: "",
        organizationTypeId: "",
        password: "",
        permissionPolicy: "1",
      },
      validationSchema: yup.object().shape({
        email: yup
          .string()
          .email(this.t("auth.login.L10"))
          .required(this.t("auth.login.L3")),
        password: yup
          .string()
          .required(this.t("auth.login.L5"))
          .matches(
            /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
            this.t("auth.signUp.SU1"),
          ),
        name: yup.string().required(this.t("auth.signUp.SU4")),
        organizationTypeId: yup.string().required(this.t("auth.signUp.SU7")),
        organizationName: yup.string().required(this.t("auth.signUp.SU15")),
      }),
    });
    const institutionTypes = [
      {
        label: this.t("auth.signUp.SU8"),
        value: 1,
      },
      { label: this.t("auth.signUp.SU9"), value: 2 },
      { label: this.t("auth.signUp.SU10"), value: 3 },
      { label: this.t("auth.signUp.SU11"), value: 4 },
      { label: this.t("auth.signUp.SU12"), value: 0 },
    ];
    return {
      isLoading: false,
      errMessage: null as string | null,
      form,
      institutionTypes,
      isVerified: false,
    };
  },
  methods: {
    getPasswordStrength(password: string): boolean[] {
      const strength: boolean[] = [];

      if (password.match(/[a-z]+/)) strength.push(true);
      if (password.match(/[A-Z]+/)) strength.push(true);
      if (password.match(/[0-9]+/)) strength.push(true);
      if (password.match(/[$@#&!]+/)) strength.push(true);

      for (let i = 0; i < 4; i += 1) {
        if (!strength[i]) strength.push(false);
      }
      return strength;
    },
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
            .post<SignUpReqDto>(
              "/nbstool-api/users/account/register",
              this.form.values,
            )
            .then(() => {
              this.$data.errMessage = null;
              this.auth.handleCurrent("SUCCESS CREATE ACCOUNT");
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
  <section class="text-neutral-800">
    <div class="all-center flex-column mb-4 gap-1">
      <NbsIconAuthAddUser
        style="width: 35px; height: 35px; margin-bottom: 2px"
        class="text-white"
      />
      <h5>{{ $t("headerFooter.H5") }}</h5>
    </div>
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
        <label for="password" class="fs-8 mb-1">
          {{ $t("auth.login.L4") }}
        </label>
        <br />
        <Field id="password" v-slot="{ field }" name="password">
          <input
            v-bind="field"
            placeholder="********"
            type="password"
            class="form-control form-control-sm"
            autocomplete="current-password"
            :disabled="isLoading"
          />
          <div class="d-flex gap-1 my-2">
            <div
              v-for="(item, idx) in getPasswordStrength(field.value)"
              :key="idx"
              class="rounded-1"
              :class="item ? 'bg-green-primary' : 'bg-neutral-300'"
              style="height: 5px; width: 80px"
            ></div>
          </div>
          <div v-if="!form.errors.password" class="fs-9">
            {{ $t("auth.signUp.SU1") }}
          </div>
          <div v-else class="fs-9 text-danger" role="alert">
            {{ form.errors.password }}
          </div>
        </Field>
      </div>
      <div class="mb-3">
        <label for="name" class="fs-8 mb-1">
          {{ $t("auth.signUp.SU2") }}
        </label>
        <br />
        <Field
          id="name"
          name="name"
          :placeholder="$t('auth.signUp.SU3')"
          class="form-control form-control-sm"
          :disabled="isLoading"
        />
        <ErrorMessage name="name" class="text-danger fs-9" />
      </div>
      <div class="mb-3">
        <label for="organizationTypeId" class="fs-8 mb-1">
          {{ $t("auth.signUp.SU5") }}
        </label>
        <br />
        <Field
          id="organizationTypeId"
          name="organizationTypeId"
          as="select"
          class="form-select form-select-sm"
          :disabled="isLoading"
        >
          <option value="" disabled>{{ $t("auth.signUp.SU6") }}</option>
          <option value="1">{{ $t("auth.signUp.SU8") }}</option>
          <option value="2">{{ $t("auth.signUp.SU9") }}</option>
          <option value="3">{{ $t("auth.signUp.SU10") }}</option>
          <option value="4">{{ $t("auth.signUp.SU11") }}</option>
          <option value="0">{{ $t("auth.signUp.SU12") }}</option>
        </Field>
        <ErrorMessage name="organizationTypeId" class="text-danger fs-9" />
      </div>
      <div class="mb-3">
        <label for="organizationName" class="fs-8 mb-1">
          {{ $t("auth.signUp.SU13") }}
        </label>
        <br />
        <Field
          id="organizationName"
          name="organizationName"
          :placeholder="$t('auth.signUp.SU14')"
          class="form-control form-control-sm"
          :disabled="isLoading"
        />
        <ErrorMessage name="organizationName" class="text-danger fs-9" />
      </div>
      <div class="fs-8" :class="errMessage ? 'mb-3' : 'mb-4'">
        <label class="mb-2">{{ $t("auth.signUp.SU16") }}</label>
        <div class="d-flex gap-2 align-items-center mb-1">
          <Field
            v-slot="{ field }"
            name="permissionPolicy"
            type="radio"
            value="1"
          >
            <input type="radio" v-bind="field" value="1" />
            {{ $t("auth.signUp.SU17") }}
          </Field>
        </div>
        <div class="d-flex gap-2 align-items-center mb-1">
          <Field
            v-slot="{ field }"
            name="permissionPolicy"
            type="radio"
            value="2"
          >
            <input type="radio" v-bind="field" value="2" />
            {{ $t("auth.signUp.SU18") }}
          </Field>
        </div>
        <div class="d-flex gap-2 align-items-center mb-1">
          <Field
            v-slot="{ field }"
            name="permissionPolicy"
            type="radio"
            value="3"
          >
            <input type="radio" v-bind="field" value="3" />
            {{ $t("auth.signUp.SU19") }}
          </Field>
        </div>
        <ErrorMessage name="permission_policy" class="text-danger fs-9" />
      </div>

      <div class="mb-4">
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

      <button
        class="btn btn-green-primary btn-sm w-100 rounded-pill d-flex justify-content-center"
        type="submit"
        :disabled="isLoading"
      >
        <span v-if="!isLoading">{{ $t("headerFooter.H5") }}</span>
        <span
          v-else
          class="spinner-border spinner-border-sm mt-1"
          role="status"
        ></span>
      </button>
    </form>
    <p class="fs-9 mt-2">
      {{ $t("auth.signUp.SU21") }}
      <b
        class="text-decoration-underline"
        role="button"
        @click="() => auth.handleCurrent('TERM CONDITION')"
      >
        {{ $t("auth.signUp.SU22") }}
      </b>
    </p>
    <p class="fw-lighter text-center mt-4 fs-8">
      {{ $t("auth.signUp.SU23") }}
      <button
        type="button"
        class="border-0 bg-transparent text-decoration-underline text-center fw-bold text-green-darker"
        @click="() => auth.handleCurrent('LOGIN')"
      >
        {{ $t("auth.signUp.SU24") }}
      </button>
    </p>
  </section>
</template>
