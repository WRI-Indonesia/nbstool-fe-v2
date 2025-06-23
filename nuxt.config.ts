import { defineNuxtConfig } from "nuxt/config";
import ckeditor5 from "@ckeditor/vite-plugin-ckeditor5";

const larkTheme = require.resolve("@ckeditor/ckeditor5-theme-lark");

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
  ],
  vitalizer: {
    disableStylesheets: "entry",
    disablePrefetchLinks: true,
  },
  gtag: {
    id: "G-0RFHR76JK7",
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
  vite: {
    plugins: [
      ckeditor5({
        theme: larkTheme,
      }),
    ],
  },
  build: {
    rollupOptions: {
      external: ["vue-toastification"],
    },
    transpile: ["vue3-table-lite"],
  },
});
