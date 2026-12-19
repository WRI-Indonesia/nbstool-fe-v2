import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  routeRules: {
    "/_nuxt/**": { headers: { "cache-control": "s-maxage=86400" } },
  },
  devtools: { enabled: true },
  // css: ["@/assets/scss/global.scss"],
  modules: [
    "nuxt-svgo",
    "@nuxtjs/eslint-module",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@sidebase/nuxt-session",
    "nuxt-clarity-analytics",
    "nuxt-gtag",
    "nuxt-highcharts",
    "nuxt-icon",
    "@hebilicious/vue-query-nuxt",
    "@nuxt/image",
    "dayjs-nuxt",
    "nuxt-vitalizer",
    // "@nuxtjs/gtm",
    "@zadigetvoltaire/nuxt-gtm",
    "nuxt-module-hotjar",
  ],
  vitalizer: {
    disableStylesheets: "entry",
    disablePrefetchLinks: true,
  },
  gtag: {
    id: process.env.GA_KEY || "G-0RFHR76JK7",
  },
  gtm: {
    id: process.env.GTM_KEY || "GTM-WZWTT7T8",
  },
  i18n: {
    vueI18n: "./i18n.config.ts",
    defaultLocale: "en",
  },
  nitro: {
    routeRules: {
      "/nbstool-api/**": {
        proxy: process.env.API_URL,
      },
      "/layer/**": {
        proxy: process.env.API_URL_LAYER,
      },
    },
  },
  plugins: [
    { src: "~/plugins/bootstrap", mode: "client" },
    { src: "~/plugins/vue-toastification.client.js", mode: "client" },
    { src: "~/plugins/vue-popper.js", mode: "client" },
  ],
  eslint: {
    lintOnStart: true,
    failOnError: true,
    failOnWarning: false,
  },
  runtimeConfig: {
    public: {
      // WIP
      // cmsPassword: process.env.CMS_PASSWORD,
      // cmsKey: process.env.CMS_KEY,
      // cmsValue: process.env.CMS_VALUE,
      apiUrl: "/nbstool-api",
      // runtime override: NUXT_PUBLIC_RECAPTCHA_SITE_KEY
      recaptchaSiteKey:
        process.env.RECAPTCHA_SITE_KEY ||
        "6LdmJNopAAAAAK298iYZnFJhfkHNskGH7to-2CkY",
    },
    cmsPassword: process.env.CMS_PASSWORD,
    cmsKey: process.env.CMS_KEY,
    cmsValue: process.env.CMS_VALUE,
    // private: {
    // },
  },
  typescript: {
    // typeCheck: true,
    // strict: true,
    tsConfig: {
      compilerOptions: {
        types: ["@types/node"],
        verbatimModuleSyntax: false,
      },
    },
  },
  svgo: {
    componentPrefix: "nbs-icon",
  },
  hotjar: {
    hotjarId: process.env.HOTJAR_ID || "6503147",
    scriptVersion: 6,

    // optionally you can turn on debug mode for development
    debug: Boolean(process.env.HOTJAR_DEBUG),
  },
  build: {
    rollupOptions: {
      external: ["vue-toastification"],
    },
    transpile: ["vue3-table-lite"],
  },
});
