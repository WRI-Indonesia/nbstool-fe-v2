<script lang="ts">
import { useAuthStore } from "~/store/auth";
import { useProfileQuery } from "~/utils/query-helper";

export default defineNuxtComponent({
  setup() {
    const route = useRoute();
    const router = useRouter();
    const auth = useAuthStore();
    const config = useRuntimeConfig();

    const { data, isPending } = useProfileQuery(config.public.apiUrl);

    return { route, router, auth, data, isPending };
  },
});
</script>
<template>
  <div
    class="p-4 rounded-3 bg-white border-1 border-stroke-light-base"
    style="box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.04)"
  >
    <ClientOnly>
      <div
        v-if="!isPending"
        class="d-flex flex-column gap-1 align-items-center"
      >
        <Icon
          v-if="data && !data?.avatar"
          name="material-symbols:account-circle"
          class="rounded-circle text-green-primary mb-2"
          filled
          style="height: 60px; width: 60px"
        />
        <div
          v-else
          class="bg-black d-flex align-items-center justify-content-center mb-2 rounded-circle border border-1"
          style="height: 100%; aspect-ratio: 1 / 1; overflow: hidden"
        >
          <img
            :src="`data:image/png;base64,${data?.avatar}`"
            style="max-height: 120px; max-width: 150px"
          />
        </div>
        <p
          class="fw-semibold fs-4 text-text-light-base-main"
          style="letter-spacing: -0.01em"
        >
          {{ data?.name }}
        </p>
        <p class="fw-regular fs-6 text-text-light-base-second">
          {{ data?.email }}
        </p>
      </div>

      <div v-else class="d-flex flex-column gap-1 align-items-center">
        <span
          class="spinner-border spinner-border-lg mt-1"
          role="status"
        ></span>
      </div>
    </ClientOnly>

    <hr class="border-stroke-light-base border-1 opacity-100 my-3" />

    <div class="d-flex flex-column gap-1 p-1">
      <div
        class="rounded-2 p-2 d-flex flex-row align-items-center text-primary-600 gap-2 pointer darken-hover-light"
        :class="
          route.path === '/profile/account'
            ? 'bg-primary-50 border-start border-4 border-primary-700'
            : 'bg-white border-4 border-start border-white'
        "
        @click="router.push('/profile/account')"
      >
        <Icon
          class="ml-2"
          name="mdi:account-outline"
          filled
          style="height: 28px; width: 28px"
        />
        <p class="fw-medium fs-6">{{ $t("headerFooter.H7") }}</p>
      </div>
      <div
        class="rounded-2 p-2 d-flex flex-row align-items-center text-primary-600 gap-2 pointer darken-hover-light"
        :class="
          route.path === '/profile/activity'
            ? 'bg-primary-50 border-start border-4 border-primary-700'
            : 'bg-white border-4 border-start border-white'
        "
        @click="router.push('/profile/activity')"
      >
        <Icon
          class="ml-2"
          name="mingcute:document-3-line"
          filled
          style="height: 28px; width: 28px"
        />
        <p class="fw-medium fs-6">{{ $t("headerFooter.H8") }}</p>
      </div>
      <!-- <div
        class="rounded-2 p-2 d-flex flex-row align-items-center text-primary-600 gap-2 pointer darken-hover-light"
        :class="
          route.path === '/profile/notification'
            ? 'bg-primary-50 border-start border-4 border-primary-700'
            : 'bg-white '
        "
        @click="router.push('/profile/notification')"
      >
        <Icon
          class="ml-2"
          name="mingcute:notification-line"
          filled
          style="height: 28px; width: 28px"
        />
        <p class="fw-medium fs-6">{{ $t("headerFooter.H9") }}</p>
      </div> -->
    </div>

    <hr class="border-stroke-light-base border-1 opacity-100 my-3" />

    <div
      class="rounded-2 bg-white p-2 d-flex flex-row align-items-center text-text-light-base-second gap-2 pointer darken-hover-light"
      @click="
        auth.onLogout(() =>
          $router.push({
            path: '/',
          }),
        )
      "
    >
      <Icon
        class="ml-2"
        name="solar:logout-2-outline"
        filled
        style="height: 28px; width: 28px"
      />
      <p class="fw-medium fs-6">{{ $t("headerFooter.H10") }}</p>
    </div>
  </div>
</template>
