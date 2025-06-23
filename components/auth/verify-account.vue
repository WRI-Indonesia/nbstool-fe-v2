<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { useAuthStore } from "~/store/auth";

interface ResendVerificationRes {
  message: string;
  status_code: number;
}

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      resend: false,
    };
  },
  methods: {
    resendVerification() {
      return axios
        .post(`${this.apiUrl}/users/account/verification/resend`, {
          email: this.auth.email,
        })
        .then((res: AxiosResponse<ResendVerificationRes>) => {
          this.auth.$patch({ email: undefined });
          if (res?.data?.status_code !== 201) {
            throw new Error("Something went wrong");
          }
        });
    },
  },
});
</script>

<template>
  <section>
    <div class="all-center flex-column text-center mx-auto col-10">
      <img
        src="@/assets/images/auth/verify-account.png"
        alt="logo"
        class="mb-3"
        :width="150"
      />
      <h5 class="mb-2">{{ $t("auth.login.V1") }}</h5>
      <p v-if="!resend" class="fs-8 mb-4">
        {{ $t("auth.login.V2") }}<br />
        {{ $t("auth.login.V3") }}
      </p>
      <div
        v-if="!resend"
        class="d-flex flex-row justify-content-between w-100 gap-2"
      >
        <div class="col-6">
          <button
            type="button"
            class="btn btn btn-outline-green-primary btn-sm w-100 rounded-pill"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            {{ $t("auth.login.V4") }}
          </button>
        </div>
        <div class="col-6">
          <button
            type="button"
            class="btn btn btn-green-primary btn-sm w-100 rounded-pill"
            @click="resend = true"
          >
            {{ $t("auth.verifyAccount.VA1") }}
          </button>
        </div>
      </div>
      <ApiHandler v-else class="mt-2" :api-callback="resendVerification">
        <p class="fs-8 mb-4">
          {{ $t("auth.verifyAccount.VA2") }}
        </p>

        <button
          type="button"
          class="btn btn btn-outline-green-primary btn-sm w-100 rounded-pill"
          data-bs-dismiss="modal"
          aria-label="Close"
        >
          {{ $t("auth.login.V4") }}
        </button>
      </ApiHandler>
    </div>
  </section>
</template>
