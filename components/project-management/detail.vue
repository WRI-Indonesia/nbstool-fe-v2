<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { PropType } from "vue";
import { IProject, IProjectDocument } from "./models";
import { useAuthStore } from "~/store/auth";
import { showModal } from "@/utils/helper";

export default defineNuxtComponent({
  props: {
    tableMaxHeight: {
      type: Number,
      required: false,
      default: 500,
    },
    currentProject: {
      type: Object as PropType<IProject | null>,
      required: false,
      default: null,
    },
  },
  setup(props) {
    const auth = useAuthStore();
    const config = useRuntimeConfig();
    const route = useRoute();
    const apiHandlerRef = ref();

    const projectId =
      props.currentProject?.project_id ?? route.params.id ?? null;

    const query = useProjectDocumentationListQuery(
      config.public.apiUrl,
      {
        project_id:
          (Array.isArray(projectId) ? JSON.stringify(projectId) : projectId) ||
          "",
      },
      {},
      {
        enabled: computed(
          () =>
            auth.getData().isLoggedIn &&
            !!(props.currentProject?.project_id ?? route.params.id ?? null),
        ),
      },
    );
    const { data } = query;

    return {
      auth,
      apiUrl: config.public.apiUrl,
      showModal,
      apiHandlerRef,
      query,
      data,
    };
  },
  data() {
    return {
      idsDownloading: [] as Array<string>,
      idsSending: [] as Array<string>,
      projectDocuments: [] as IProjectDocument[],
      projectId: null as null | string | string[],
    };
  },
  methods: {
    showGenerateTemplateModal() {
      // Check login or not
      if (!this.auth.getData()?.isLoggedIn) {
        this.auth.handleCurrent("LOGIN");
        this.auth.showModal();
        return;
      }
      showModal("generateTemplateModal");
    },
    getData() {
      const projectId =
        this.currentProject?.project_id ?? this.$route.params.id ?? undefined;

      const data = {
        project_id:
          (Array.isArray(projectId) ? JSON.stringify(projectId) : projectId) ||
          "",
      };

      return axios
        .get(
          `${this.apiUrl}/projects/documents?${new URLSearchParams(data).toString()}`,
        )
        .then((res: AxiosResponse<IProjectDocument[]>) => {
          this.projectDocuments = res.data;
        });
    },
    handleCloseModal() {
      const closeModalBtnEl = document.getElementById(
        "projectDocumentsModalCloseBtn",
      );
      if (closeModalBtnEl) closeModalBtnEl.click();
    },
    onViewDocument(doc: IProjectDocument) {
      this.handleCloseModal();
      this.$router.push(
        `/project-management/form/ccb/1?project_id=${doc.project_id}&document_id=${doc.document_id}`,
      );
    },
    onDownloadDocument(doc: IProjectDocument) {
      if (this.idsDownloading.includes(doc.document_id)) return;
      this.idsDownloading.push(doc.document_id);
      return axios({
        url: `${this.apiUrl}/documents/download/docx?${new URLSearchParams({ document_id: doc.document_id }).toString()}`,
        method: "GET",
        // data: {
        //   document_id: doc.document_id,
        // },
        responseType: "blob",
      })
        .then((response) => {
          // create file link in browser's memory
          const href = URL.createObjectURL(response.data);

          // create "a" HTML element with href to file & click
          const link = document.createElement("a");
          link.href = href;
          link.setAttribute("download", `${doc.document_name}.docx`); // or any other extension
          document.body.appendChild(link);
          link.click();

          // clean up "a" element & remove ObjectURL
          document.body.removeChild(link);
          URL.revokeObjectURL(href);
        })
        .catch((e) => alert(e))
        .finally(() => {
          this.idsDownloading = this.idsDownloading.filter(
            (item) => item !== doc.document_id,
          );
          this.handleCloseModal();
        });
    },
    onSendDocument(doc: IProjectDocument) {
      if (this.idsSending.includes(doc.document_id)) return;
      this.idsSending.push(doc.document_id);
      return axios({
        url: `${this.apiUrl}/incubators/review`,
        method: "POST",
        data: {
          document_id: doc.document_id,
        },
        responseType: "blob",
      })
        .then(() => {
          // create file link in browser's memory
          // const href = URL.createObjectURL(response.data);
          // // create "a" HTML element with href to file & click
          // const link = document.createElement("a");
          // link.href = href;
          // link.setAttribute("download", `${doc.document_name}.docx`); // or any other extension
          // document.body.appendChild(link);
          // link.click();
          // // clean up "a" element & remove ObjectURL
          // document.body.removeChild(link);
          // URL.revokeObjectURL(href);
          const { $toast } = useNuxtApp();
          $toast.success("Document has been succesfully sent for review !");
        })
        .catch((e) => alert(e))
        .finally(() => {
          this.idsSending = this.idsSending.filter(
            (item) => item !== doc.document_id,
          );
          this.handleCloseModal();
        });
    },
  },
  computed: {
    computedData() {
      return this.data;
    },
  },
});
</script>

<template>
  <section>
    <div>
      <div class="d-sm-flex justify-content-between align-items-center mb-3">
        <h6 class="flex-1 mb-sm-0 mb-3">
          {{ $t("projectManagement.detail.H5") }}
        </h6>
        <button
          class="btn btn-sm btn-green-primary fs-9 rounded-pill"
          @click="showGenerateTemplateModal"
        >
          {{ $t("projectManagement.detail.H10") }}
          <Icon name="material-symbols:add" />
        </button>
      </div>
    </div>
    <div
      class="overflow-y-auto table-responsive"
      :style="{ maxHeight: `${tableMaxHeight}px` }"
    >
      <table class="table fs-9">
        <thead>
          <tr>
            <th
              class="text-neutral-600 whitespace-nowrap"
              style="min-width: 120px"
            >
              {{ $t("projectManagement.detail.H6") }}
            </th>
            <th class="text-neutral-600 whitespace-nowrap">
              {{ $t("projectManagement.detail.H7") }}
            </th>
            <!-- <th class="text-neutral-600 whitespace-nowrap">
              {{ $t("projectManagement.detail.H8") }}
            </th> -->
            <th class="text-neutral-600">
              {{ $t("projectManagement.detail.H9") }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="!data">
            <td colspan="4">
              <QueryHandler :query-object="query">
                <div class="text-center">
                  {{ $t("projectManagement.detail.H13") }}
                </div>
              </QueryHandler>
            </td>
          </tr>
          <tr
            v-for="document in computedData"
            v-else
            :key="document.document_id"
            class="align-middle"
          >
            <td>{{ document.document_name }}</td>
            <td>{{ document.document_type }}</td>
            <!-- <td>
              <div
                class="btn btn-green-lighter btn-sm fs-9 text-green-secondary cursor-default"
                style="height: 28px"
                :class="
                  document.document_status === 'Draft'
                    ? 'bg-green-lighter'
                    : 'bg-blue-lighter'
                "
              >
                {{ document.document_status }}
              </div>
            </td> -->
            <td>
              <div class="d-flex gap-2 align-items-center">
                <button
                  v-if="document.document_type.toLowerCase() === 'ccb'"
                  class="btn btn-sm btn-outline-green-primary rounded-pill fs-9"
                  :style="{ width: currentProject ? '150px' : '50px' }"
                  @click="onViewDocument(document)"
                  title="View"
                >
                  <div class="all-center gap-1">
                    {{ currentProject ? "View" : "" }}
                    <Icon name="hugeicons:view" class="fs-8" />
                  </div>
                </button>
                <button
                  v-else
                  class="opacity-0"
                  disabled
                  :style="{ width: currentProject ? '150px' : '50px' }"
                >
                  <div class="all-center gap-1">
                    {{ currentProject ? "View" : "" }}
                    <Icon name="hugeicons:view" class="fs-8" />
                  </div>
                </button>
                <button
                  class="btn btn-sm btn-outline-green-primary rounded-pill fs-9"
                  :style="{ width: currentProject ? '150px' : '50px' }"
                  @click="onDownloadDocument(document)"
                  title="Download"
                >
                  <div
                    v-if="!idsDownloading.includes(document.document_id)"
                    class="all-center gap-1"
                  >
                    {{ currentProject ? "Download" : "" }}
                    <NbsIconProjectManagementDownload class="fs-8" />
                  </div>
                  <div
                    v-else
                    class="spinner-border text-green-primary spinner-grow-sm fs-10"
                    role="status"
                  >
                    <span class="visually-hidden">Loading...</span>
                  </div>
                </button>
                <!-- <button
                  class="btn btn-sm btn-green-primary rounded-pill fs-9"
                  :style="{ width: currentProject ? '150px' : '50px' }"
                  @click="onSendDocument(document)"
                  title="Submit"
                >
                  <div class="all-center gap-1">
                    <div v-if="!idsSending.includes(document.document_id)">
                      {{ currentProject ? "Submit" : "" }}
                      <Icon name="tabler:send" class="fs-8" />
                    </div>
                    <div
                      v-else
                      class="spinner-border text-white spinner-grow-sm fs-10"
                      role="status"
                    >
                      <span class="visually-hidden">Loading...</span>
                    </div>
                  </div>
                </button> -->
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
