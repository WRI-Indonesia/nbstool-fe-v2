<script lang="ts">
import Popper from "vue3-popper";
import logo from "@/assets/images/logos/scene-black.png";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: { Popper },
  setup() {
    const auth = useAuthStore();
    const { locale } = useI18n();
    return {
      auth,
      locale,
    };
  },
  data() {
    return {
      locales: [
        { code: "en", name: "English" },
        { code: "id", name: "Bahasa Indonesia" },
        { code: "th", name: "Thailand" },
        { code: "km", name: "Cambodia" },
        { code: "tl", name: "Philippines" },
        { code: "vi", name: "Vietnam" },
      ],
      logo,
    };
  },
  methods: {
    changeLocale(e: Event) {
      if (process.client) {
        const el = e.target as HTMLInputElement;
        localStorage.setItem("selectedLocale", el.value);
      }
    },
    navClass(url: string, idx: number): string {
      let result = idx === 0 ? "mt-lg-0 mt-3" : "";
      return this.$route.path.split("/")[1].toLowerCase() === url
        ? (result += " fw-bold")
        : result;
    },
    onLogin() {
      this.auth.showModal();
      this.auth.handleCurrent("LOGIN");
    },
    onSignUp() {
      this.auth.showModal();
      this.auth.handleCurrent("SIGN UP");
    },
  },
  computed: {
    routes(): { url: string; label: string }[] {
      return [
        { url: "", label: this.$t("headerFooter.H1") },
        { url: "interactive-map", label: this.$t("headerFooter.H2") },
        { url: "project-management", label: this.$t("headerFooter.H3") },
      ];
    },
  },
  mounted() {
    if (process.client) {
      const savedLocale = localStorage.getItem("selectedLocale");
      if (
        savedLocale &&
        this.locales.find((locale) => locale.code === savedLocale)
      ) {
        this.$i18n.locale = savedLocale;
      } else {
        // Set default locale if no saved locale found
        this.$i18n.locale = "en";
      }
    }
  },
});
</script>

<template>
  <AuthModal />
  <header class="position-fixed z-1000 top-0 w-100 shadow-sm bg-white">
    <div class="w-100 max-w-lg px-md-4 px-3 mx-auto py-1">
      <nav class="navbar navbar-expand-lg navbar-light bg-white px-0">
        <div class="container-fluid px-0">
          <a href="/">
            <img :src="logo" alt="logo" :width="128" />
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div id="navbarNavAltMarkup" class="collapse navbar-collapse">
            <div
              class="navbar-nav ms-auto align-items-lg-center fs-8 gap-3 text-neutral-600 pb-lg-0 pb-4"
            >
              <NuxtLink
                v-for="(item, idx) in routes"
                :key="item.url"
                :class="navClass(item.url, idx)"
                :href="`/${item.url}`"
                replace
                class="nav-link py-0"
              >
                {{ item.label }}
              </NuxtLink>
              <ClientOnly>
                <div v-if="auth.isLoggedIn" class="dropdown">
                  <div
                    class="p-1 px-2 bg-green-primary rounded-pill d-flex flex-row align-items-center gap-1 pointer darken-hover-light"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <Icon
                      name="material-symbols:account-circle"
                      class="text-white"
                      filled
                      style="height: 20px; width: 20px"
                    />
                    <p class="fs-8 text-white">{{ $t("headerFooter.H6") }}</p>
                    <Icon
                      name="tabler:chevron-down"
                      class="text-white"
                      filled
                      style="height: 10px; width: 10px"
                    />
                  </div>
                  <ul
                    class="dropdown-menu fs-9 py-0"
                    aria-labelledby="navbarDropdown"
                  >
                    <li class="">
                      <a
                        class="dropdown-item px-2 py-2 rounded-2"
                        href="/profile/account"
                      >
                        {{ $t("headerFooter.H7") }}
                      </a>
                    </li>
                    <!-- <li class="py-1">
                      <a
                        class="dropdown-item px-2 py-2 rounded-2"
                        href="/profile/activity"
                      >
                        {{ $t("headerFooter.H8") }}
                      </a>
                    </li> -->
                    <!-- <li class="py-1">
                      <a class="dropdown-item" href="/profile/notification">
                        {{ $t("headerFooter.H9") }}
                      </a>
                    </li> -->
                    <li class="py-0"><hr class="dropdown-divider my-0" /></li>
                    <li class="">
                      <a
                        class="dropdown-item pointer px-2 py-2 rounded-2"
                        @click="
                          auth.onLogout(() =>
                            $router.push({
                              path: '/',
                            }),
                          )
                        "
                      >
                        {{ $t("headerFooter.H10") }}
                      </a>
                    </li>
                  </ul>
                </div>
                <button
                  v-if="!auth.isLoggedIn"
                  class="btn btn-outline-green-primary rounded-pill btn-sm px-3"
                  @click="() => onLogin()"
                >
                  {{ $t("headerFooter.H4") }}
                </button>
                <button
                  v-if="!auth.isLoggedIn"
                  class="btn btn-green-primary rounded-pill btn-sm px-3"
                  @click="() => onSignUp()"
                >
                  {{ $t("headerFooter.H5") }}
                </button>
                <div
                  class="btn btn-sm btn-transparent border-black rounded-pill"
                >
                  <select
                    v-model="$i18n.locale"
                    class="border-0 btn btn-sm btn-transparent p-0 w-100"
                    @change="changeLocale"
                    aria-label="Select Language"
                  >
                    <option value="en">EN&nbsp;🇺🇸</option>
                    <option value="id">ID&nbsp;🇮🇩</option>
                    <option value="th">TH&nbsp;🇹🇭</option>
                    <option value="km">KM&nbsp;🇰🇭</option>
                    <option value="tl">TL&nbsp;🇵🇭</option>
                    <option value="vi">VI&nbsp;🇻🇳</option>
                  </select>
                </div>
              </ClientOnly>
            </div>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
