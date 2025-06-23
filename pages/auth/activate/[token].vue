<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { useAuthStore } from "~/store/auth";

interface ActivateRes {
  result: {
    message: string;
    status: string;
    user_email: string;
  };
  status_code: number;
}

interface ResendVerificationRes {
  message: string;
  status_code: number;
}

export default defineNuxtComponent({
  setup() {
    definePageMeta({
      layout: "empty",
    });
    useHead({
      title: "NbS Tool: Account Activation",
    });
    const route = useRoute();
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    return {
      token: route.params.token,
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      isExpired: false,
      resend: false,
      userEmail: null as null | string,
    };
  },
  methods: {
    getData() {
      return axios
        .get(`${this.apiUrl}/users/account/verification/${this.token}`)
        .then((res: AxiosResponse<ActivateRes>) => {
          if (
            res?.data?.status_code === 401 &&
            res?.data?.result?.status === "fail"
          ) {
            this.$data.userEmail = res?.data?.result?.user_email;
            this.$data.isExpired = true;
          }
        });
    },
    resendVerification() {
      return axios
        .post(`${this.apiUrl}/users/account/verification/resend`, {
          email: this.$data.userEmail,
        })
        .then((res: AxiosResponse<ResendVerificationRes>) => {
          if (res?.data?.status_code !== 201) {
            throw new Error("Something went wrong");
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
        class="h-100 px-3 px-md-4 all-center flex-column align-items-center"
        style="min-height: 550px"
      >
        <h2 class="mb-3">NbS Tool</h2>
        <section class="p-md-4 p-3 rounded-3 shadow-sm w-100 max-w-xs bg-white">
          <ApiHandler v-if="!isExpired" :api-callback="getData">
            <div class="all-center flex-column">
              <p class="mb-3 fs-5 text-center">
                {{ $t("auth.activate.A1") }} 🎉
              </p>
              <button
                class="btn btn-green-primary fs-8 rounded-pill"
                @click="navigateTo('/')"
              >
                <Icon
                  name="ri:send-plane-2-line"
                  style="margin-bottom: 2"
                  class="fs-6 me-1"
                />
                {{ $t("auth.activate.A2") }}
              </button>
            </div>
          </ApiHandler>
          <div
            v-if="isExpired && !resend"
            class="all-center flex-column text-center p-3 pb-2 mx-auto col-10"
          >
            <h5 class="mb-3 fs-3 fw-medium">{{ $t("auth.activate.A3") }}</h5>
            <p class="fs-8 mb-3 fw-regular text-neutral-700">
              {{ $t("auth.activate.A4") }}
            </p>
            <img
              src="@/assets/images/auth/expired.png"
              alt="logo"
              class="mb-5"
              :width="180"
            />
            <button
              type="button"
              class="btn btn btn-green-primary btn-sm w-100 rounded-pill"
              @click="resend = true"
            >
              {{ $t("auth.activate.A5") }}
            </button>
          </div>
          <ApiHandler
            v-if="isExpired && resend"
            :api-callback="resendVerification"
          >
            <div
              class="all-center flex-column text-center p-3 pb-2 mx-auto col-10"
            >
              <img
                src="@/assets/images/auth/verify-account.png"
                alt="logo"
                class="mb-3"
                :width="150"
              />
              <h5 class="mb-1">{{ $t("auth.login.V1") }}</h5>
              <p class="fs-8 mb-4">
                {{ $t("auth.login.V2") }}<br />
                {{ $t("auth.login.V3") }}
              </p>
              <button
                type="button"
                class="btn btn btn-outline-green-primary btn-sm w-100 rounded-pill"
                @click="
                  () => {
                    navigateTo('/');
                    auth.showModal();
                    auth.handleCurrent('LOGIN');
                  }
                "
              >
                {{ $t("auth.login.V4") }}
              </button>
            </div>
          </ApiHandler>
        </section>
      </section>
    </HomeLandingParallax>
  </div>
</template>
