<script lang="ts">
export default defineNuxtComponent({});
</script>

<template>
  <section>
    <div class="all-center flex-column text-center">
      <img
        src="@/assets/images/auth/success-create-account.png"
        alt="logo"
        class="mb-3"
        :width="150"
      />
      <h5 class="mb-1">{{ $t("auth.signUp.SU25") }}</h5>
      <p class="fs-8 mb-4">
        {{ $t("auth.signUp.SU26") }}<br />
        {{ $t("auth.signUp.SU27") }}
      </p>
      <button
        type="button"
        class="btn btn btn-outline-green-primary btn-sm w-100 rounded-pill"
        data-bs-dismiss="modal"
        aria-label="Close"
      >
        {{ $t("auth.signUp.SU28") }}
      </button>
    </div>
  </section>
</template>
