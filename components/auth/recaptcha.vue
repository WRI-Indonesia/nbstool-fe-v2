<script lang="ts">
import { ErrorMessage, Field } from "vee-validate";
import { WindowWithCallbacks } from "./models";

export default defineNuxtComponent({
  components: {
    ErrorMessage,
    Field,
  },
  props: {
    recaptchaCallback: {
      type: Function as PropType<() => void>,
      required: true,
    },
    recaptchaExpiredCallback: {
      type: Function as PropType<() => void>,
      required: true,
    },
    recaptchaErrorCallback: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  mounted() {
    (window as WindowWithCallbacks & typeof globalThis).recaptchaCallback =
      this.$props.recaptchaCallback;

    (
      window as WindowWithCallbacks & typeof globalThis
    ).recaptchaExpiredCallback = this.$props.recaptchaExpiredCallback;

    (window as WindowWithCallbacks & typeof globalThis).recaptchaErrorCallback =
      this.$props.recaptchaErrorCallback;
  },
});
</script>

<template>
  <div>
    <ClientOnly>
      <div
        class="g-recaptcha"
        data-sitekey="6LdmJNopAAAAAK298iYZnFJhfkHNskGH7to-2CkY"
        data-callback="recaptchaCallback"
        data-expired-callback="recaptchaExpiredCallback"
        data-error-callback="recaptchaErrorCallback"
      ></div>
    </ClientOnly>
    <ErrorMessage name="captcha" class="text-danger fs-9" />
  </div>
</template>
