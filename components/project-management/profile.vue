<script lang="ts">
import { Skeleton } from "vue-loading-skeleton";
import { useProfileQuery } from "~/utils/query-helper";

export default defineNuxtComponent({
  components: {
    Skeleton,
  },
  props: {
    totalProject: { type: Number, default: 0 },
  },
  setup() {
    const router = useRouter();
    const config = useRuntimeConfig();

    const { data, isFetching, refetch, isLoading } = useProfileQuery(
      config.public.apiUrl,
    );

    return { router, data, isFetching, refetch, isLoading };
  },
  methods: {
    handleCreateNewProject() {
      this.router.push("/interactive-map");
    },
  },
});
</script>

<template>
  <section
    class="mb-4 bg-white p-3 d-flex flex-md-row flex-column justify-content-between gap-3 rounded-3 shadow-sm"
  >
    <div class="d-flex gap-3 align-items-center">
      <div class="d-flex flex-column gap-1 align-items-center">
        <Skeleton :loading="isFetching" circle width="120px" height="120px" />
        <Icon
          v-if="!isFetching && data && !data?.avatar"
          name="material-symbols:account-circle"
          class="rounded-circle text-green-primary"
          filled
          style="height: 120px; width: 120px"
        />
        <div
          v-else-if="!isFetching && data && data.avatar"
          class="bg-black d-flex align-items-center justify-content-center mb-2 rounded-circle border border-1"
          style="height: 100%; aspect-ratio: 1 / 1; overflow: hidden"
        >
          <img
            alt="avatar"
            :src="`data:image/png;base64,${data?.avatar}`"
            style="max-height: 120px; max-width: 150px"
          />
        </div>
      </div>
      <div>
        <h5 class="mb-3 w-3xs cut-text">{{ data?.name }}</h5>
        <div class="d-flex gap-2 flex-sm-row flex-column">
          <div class="w-sm-4xs">
            <div class="d-flex gap-2 align-items-center mb-2">
              <NbsIconProjectManagementRole class="text-neutral-900" />
              <Skeleton
                :loading="isFetching"
                :class="!isFetching ? 'visually-hidden' : ''"
                width="120px"
                height="1em"
              />
              <p
                class="fs-9 cut-text flex-1"
                :class="isFetching ? 'visually-hidden' : ''"
                :title="data?.role || '-'"
              >
                {{ data?.role || "-" }}
              </p>
            </div>
            <div class="d-flex gap-2 align-items-center mb-2">
              <NbsIconProjectManagementMapMarker class="text-neutral-900" />
              <Skeleton
                :loading="isFetching"
                :class="!isFetching ? 'visually-hidden' : ''"
                width="120px"
                height="1em"
              />
              <p
                class="fs-9 cut-text flex-1"
                :class="isFetching ? 'visually-hidden' : ''"
                :title="
                  data?.city && data?.country
                    ? `${data?.city}, ${data?.country}`
                    : '-'
                "
              >
                {{
                  data?.city && data?.country
                    ? `${data?.city}, ${data?.country}`
                    : "-"
                }}
              </p>
            </div>
            <div class="d-flex gap-2 align-items-center">
              <NbsIconProjectManagementPhone class="text-white" />
              <Skeleton
                :loading="isFetching"
                :class="!isFetching ? 'visually-hidden' : ''"
                width="120px"
                height="1em"
              />
              <p
                class="fs-9 cut-text flex-1"
                :class="isFetching ? 'visually-hidden' : ''"
                :title="data?.phone || '-'"
              >
                {{ data?.phone || "-" }}
              </p>
            </div>
          </div>
          <div class="w-sm-4xs">
            <div class="d-flex gap-2 align-items-center mb-2">
              <NbsIconProjectManagementOrganization filled />
              <Skeleton
                :loading="isFetching"
                :class="!isFetching ? 'visually-hidden' : ''"
                width="120px"
                height="1em"
              />
              <p
                class="fs-9 cut-text flex-1"
                :class="isFetching ? 'visually-hidden' : ''"
                :title="data?.organization_name"
              >
                {{ data?.organization_name }}
              </p>
            </div>
            <div class="d-flex gap-2 align-items-center">
              <NbsIconProjectManagementEmail class="text-neutral-900" />
              <Skeleton
                :loading="isFetching"
                :class="!isFetching ? 'visually-hidden' : ''"
                width="120px"
                height="1em"
              />
              <p
                class="fs-9 cut-text flex-1"
                :class="isFetching ? 'visually-hidden' : ''"
                :title="data?.email"
              >
                {{ data?.email }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="d-flex flex-lg-row flex-md-column flex-sm-row flex-column gap-2"
    >
      <div class="d-flex flex-md-column gap-2">
        <div
          class="all-center flex-md-column border-dot border-green-primary rounded-3 flex-1 p-lg-3 px-lg-4 p-md-2 py-1 px-2 rounded-3"
        >
          <h1 class="text-center d-md-block d-none">{{ totalProject }}</h1>
          <h6 class="text-center d-md-none me-1">{{ totalProject }}</h6>
          <p class="fs-8">{{ $t("projectManagement.landing.PM1") }}</p>
        </div>
      </div>
      <button
        class="p-lg-3 p-2 btn btn-green-primary rounded-3 all-center flex-lg-column flex-row gap-2 h-100"
        @click="handleCreateNewProject"
      >
        <NbsIconProjectManagementAddPolygon
          filled
          class="d-lg-block d-none fs-1 mb-0"
        />
        <NbsIconProjectManagementAddPolygon
          filled
          class="d-lg-none d-block fs-6"
        />
        <span class="fs-9 fw-semibold text-start">{{
          $t("projectManagement.landing.PM2")
        }}</span>
      </button>
    </div>
  </section>
</template>
