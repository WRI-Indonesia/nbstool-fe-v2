import { defineNuxtPlugin } from "#app";
import * as vt from "vue-toastification";

import "@/assets/scss/_toast.scss";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(vt.default, {
    transition: "Vue-Toastification__fade",
    maxToasts: 5,
    newestOnTop: true,
    position: vt.POSITION.BOTTOM_CENTER,
    timeout: 2000,
    closeButton: false,
    hideProgressBar: true,
    pauseOnFocusLoss: false,
    pauseOnHover: false,
  });
  return {
    provide: {
      toast: vt.useToast(),
    },
  };
});
