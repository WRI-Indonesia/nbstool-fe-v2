<script lang="ts">
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  setup() {
    const auth = useAuthStore();
    const router = useRouter();
    return { auth, router };
  },
  methods: {
    onSignIn() {
      this.auth.handleCurrent("LOGIN");
    },
  },
});
</script>

<template>
  <section>
    <div class="all-center flex-column text-center">
      <!-- <NbsIconAuthResetPassword style="font-size: 150px" filled /> -->
      <img
        src="@/assets/images/auth/auth-reset-password.webp"
        alt="logo"
        class="mb-3"
        :width="150"
      />
      <h5 class="mb-1">{{ $t("auth.forgetPassword.FP7") }}</h5>
      <p class="fs-8 mb-4">{{ $t("auth.forgetPassword.FP8") }}</p>
      <button
        type="button"
        class="btn btn-green-primary btn-sm w-100 rounded-pill"
        @click="onSignIn"
      >
        {{ $t("auth.forgetPassword.FP9") }}
      </button>
    </div>
  </section>
</template>
