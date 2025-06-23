<script lang="ts">
import { useAuthStore } from "@/store/auth";

export default defineNuxtComponent({
  name: "AuthModal",
  setup() {
    const auth = useAuthStore();
    return {
      auth,
    };
  },
});
</script>

<template>
  <div
    id="auth-modal"
    class="modal fade"
    tabindex="-1"
    aria-labelledby="auth-modal-label"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content rounded-4 py-3">
        <div class="modal-header border-0 py-0">
          <button
            id="btn-close-modal-auth"
            type="button"
            class="btn-close fs-9"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div class="modal-body py-3 px-5">
          <AuthLogin v-if="auth.current === 'LOGIN'" />
          <div
            v-if="
              auth.current === 'SIGN UP' || auth.current === 'TERM CONDITION'
            "
          >
            <AuthSingUp :class="auth.current === 'SIGN UP' ? '' : 'd-none'" />
            <AuthTermCondition
              :class="auth.current === 'TERM CONDITION' ? '' : 'd-none'"
            />
          </div>
          <AuthForgetPassword v-if="auth.current === 'FORGET PASSWORD'" />
          <AuthSuccessResetPassword
            v-if="auth.current === 'SUCCESS RESET PASSWORD'"
          />
          <AuthSuccessCreateAccount
            v-if="auth.current === 'SUCCESS CREATE ACCOUNT'"
          />
          <AuthVerifyAccount v-if="auth.current === 'VERIFY ACCOUNT'" />
          <div v-else></div>
        </div>
      </div>
    </div>
  </div>
</template>
