<script lang="ts">
import axios from "axios";
import { useQuery } from "@tanstack/vue-query";
import { CCBFormData } from "~/components/project-management/form/ccb";

const getter = async (url: string): Promise<CCBFormData> =>
  await axios.get(url).then((res) => res?.data);

export default defineNuxtComponent({
  setup() {
    useHead({
      title: "NbS Tool: Project Management",
    });

    const config = useRuntimeConfig();

    const route = useRoute();

    // const templateType = route.params.template;
    const templateType = route.params.template;
    const sectionNumber = route.params.no;

    // const sessionId = "932166d4-0ef9-4bef-9c86-4b3ced8f42b2";
    const sessionId =
      (Array.isArray(route.query.project_id)
        ? JSON.stringify(route.query.project_id)
        : route.query.project_id) || "";
    const documentType = "CCB";

    const body = {
      // session_id: sessionId,
      session_id: sessionId,
      document_type: documentType,
    };

    const { data, isFetched, isFetching, isError } = useQuery<CCBFormData>({
      queryKey: ["form-data", documentType, sessionId],
      queryFn: () =>
        getter(
          `${config.public.apiUrl}/documents/ccb?${new URLSearchParams(body).toString()}`,
        ),
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
    });

    return {
      apiUrl: config.public.apiUrl,
      templateType,
      sectionNumber,
      data,
      isFetched,
      isError,
      isFetching,
    };
  },
});
</script>

<template>
  <div class="bg-neutral-100 pt-9 pb-4">
    <div class="max-w-lg w-100 mx-auto px-4">
      <ProjectManagementFormHeader />
      <div v-if="isFetching" class="all-center w-100" style="min-height: 100vh">
        <div class="spinner-border text-green-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
      <div v-else-if="isFetched">
        <ProjectManagementFormCcb
          v-if="templateType === 'ccb' && sectionNumber === '1'"
          :query="data?.result?.section_1"
        />
        <ProjectManagementFormCcb2
          v-if="templateType === 'ccb' && sectionNumber === '2'"
          :query="data?.result?.section_2"
        />
        <ProjectManagementFormCcb3
          v-if="templateType === 'ccb' && sectionNumber === '3'"
          :query="data?.result?.section_3"
        />
        <ProjectManagementFormCcb4
          v-if="templateType === 'ccb' && sectionNumber === '4'"
          :query="data?.result?.section_4"
        />
        <ProjectManagementFormCcb5
          v-if="templateType === 'ccb' && sectionNumber === '5'"
          :query="data?.result?.section_5"
        />
      </div>
    </div>
  </div>
</template>

<style>
.chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(0deg);
}
.rotate-chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(180deg);
}
</style>
