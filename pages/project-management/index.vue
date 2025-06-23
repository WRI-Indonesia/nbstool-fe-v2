<script lang="ts">
import { useAuthStore } from "~/store/auth";
import { useProjectListQuery } from "~/utils/query-helper";

export default defineNuxtComponent({
  setup() {
    useHead({
      title: "NbS Tool: Project Management",
    });

    const auth = useAuthStore();
    const config = useRuntimeConfig();

    const { data, refetch, error, isError, isFetching } = useProjectListQuery(
      config.public.apiUrl,
    );

    return {
      auth,
      apiUrl: config.public.apiUrl,
      data,
      refetch,
      error,
      isError,
      isFetching,
    };
  },
});
</script>

<template>
  <div>
    <div class="bg-neutral-100 pt-6 pb-4">
      <div class="max-w-lg w-100 mx-auto p-4 min-vh-100">
        <div
          :class="isError && error ? '' : 'd-none'"
          class="all-center flex-column fs-1 text-green-primary"
        >
          <NbsIconMapRefresh role="button" @click="refetch" />
          <div class="fs-9 text-danger">{{ error }}</div>
        </div>
        <ProjectManagementProfile
          :total-project="data?.result.projects.length"
        />
        <div class="all-center" :class="isFetching ? '' : 'd-none'">
          <div class="spinner-border text-green-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div :class="!isFetching && !isError ? '' : 'd-none'">
          <ProjectManagementTable :projects="data?.result.projects" />
        </div>
      </div>
    </div>
  </div>
</template>
