<script lang="ts">
import axios, { AxiosError } from "axios";
import { Form as VeeForm, ErrorMessage, Field, useForm } from "vee-validate";
import * as yup from "yup";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: {
    VeeForm,
    ErrorMessage,
    Field,
  },
  setup() {
    definePageMeta({
      layout: "empty",
    });
    useHead({
      title: "NbS Tool: Reset Password",
    });
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    const form = useForm<{ password: string; passwordConfirmation: string }>({
      initialValues: {
        password: "",
        passwordConfirmation: "",
      },
      validationSchema: yup.object().shape({
        password: yup
          .string()
          .required("Password can`t be empty")
          .matches(
            /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
            "A strong password is a password that have 8 characters, combines letters, numbers, symbols, and both uppercase and lowercase letters.",
          ),
        passwordConfirmation: yup
          .string()
          .oneOf([yup.ref("password"), ""], "Passwords must match")
          .required("Re-type new password can`t be empty"),
      }),
    });

    return {
      form,
      token: route.params.token,
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      isLoading: false,
      errMessage: null as string | null,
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
        if (Object.keys(this.form.errors.value).length === 0) {
          this.$data.isLoading = true;
          this.$data.errMessage = null;
          axios
            .post(
              `${this.apiUrl}/users/account/reset-password`,
              { password: this.form.values.password },
              {
                headers: {
                  Authorization: `Bearer ${this.token}`,
                },
              },
            )
            .then(() => {
              this.auth.handleCurrent("SUCCESS RESET PASSWORD");
              this.auth.showModal();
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
  },
});
</script>

<template>
  <div>
    <AuthModal />
    <header class="position-fixed z-1000 top-0 w-100 bg-transparent">
      <div class="w-100 max-w-lg px-md-4 px-3 mx-auto py-1">
        <nav class="navbar navbar-expand-lg bg-transparent px-0">
          <div class="container-fluid px-0">
            <a href="/">
              <img
                src="@/assets/images/logos/scene-black.png"
                alt="logo"
                :width="128"
              />
            </a>
          </div>
        </nav>
      </div>
    </header>
    <HomeLandingParallax>
      <section
        class="h-100 px-3 px-md-4 all-center flex-column"
        style="min-height: 550px"
      >
        <h3 class="mb-3">NbS Tool</h3>
        <section class="p-md-4 p-3 rounded-3 shadow-sm w-100 max-w-xs bg-white">
          <p class="mb-4 fs-5">Confirm New Password</p>
          <form @submit="onSubmit">
            <div class="mb-3">
              <Field id="password" v-slot="{ field }" name="password">
                <div class="row align-items-center">
                  <label for="password" class="fs-8 col-4">
                    New Password
                  </label>
                  <div class="col-8">
                    <input
                      v-bind="field"
                      placeholder="********"
                      type="password"
                      class="form-control form-control-sm"
                      autocomplete="current-password"
                      :disabled="isLoading"
                    />
                  </div>
                </div>
                <div class="offset-4 ps-2">
                  <div class="d-flex gap-1 my-2">
                    <div
                      v-for="(item, idx) in getPasswordStrength(field.value)"
                      :key="idx"
                      class="rounded-1"
                      :class="item ? 'bg-green-primary' : 'bg-neutral-300'"
                      style="height: 5px; width: 80px"
                    ></div>
                  </div>
                  <div v-if="!form.errors.value.password" class="fs-9">
                    A strong password is a password that have 8 characters,
                    combines letters, numbers, symbols, and both uppercase and
                    lowercase letters.
                  </div>
                  <div v-else class="fs-9 text-danger" role="alert">
                    {{ form.errors.value.password }}
                  </div>
                </div>
              </Field>
            </div>
            <div class="mb-3 row align-items-center">
              <label for="passwordConfirmation" class="fs-8 col-4">
                Re Type New Password
              </label>
              <div class="col-8">
                <Field
                  id="passwordConfirmation"
                  name="passwordConfirmation"
                  type="password"
                  placeholder="********"
                  class="form-control form-control-sm"
                  autocomplete="false"
                  :disabled="isLoading"
                />
                <ErrorMessage
                  name="passwordConfirmation"
                  class="text-danger fs-9"
                />
              </div>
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
              class="btn btn-sm btn-green-primary w-100 rounded-pill d-flex justify-content-center"
              :disabled="isLoading"
              type="submit"
            >
              <span v-if="!isLoading">Update your password</span>
              <span
                v-else
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </button>
          </form>
        </section>
      </section>
    </HomeLandingParallax>
  </div>
</template>
