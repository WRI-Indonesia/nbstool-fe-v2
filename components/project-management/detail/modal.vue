<script lang="ts">
import axios from "axios";

export default defineNuxtComponent({
  props: {
    documentId: { type: String as PropType<string | null>, default: null },
  },
  setup() {
    const config = useRuntimeConfig();

    return { apiUrl: config.public.apiUrl };
  },
  methods: {
    closeModal() {
      const el = document.getElementById("documentDownloadModalCloseBtn");
      if (el) el.click();
    },
    onDownloadDocument() {
      return axios({
        url: `${this.apiUrl}/documents/download/docx?${new URLSearchParams({ document_id: this.documentId || "" }).toString()}`,
        method: "POST",
        // data: {
        //   document_id: this.documentId,
        // },
      }).then(() => {});
    },
  },
});
</script>

<template>
  <div
    id="documentDownloadModal"
    class="modal fade"
    tabindex="-1"
    aria-labelledby="documentDownloadModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered max-w-sm">
      <div class="modal-content rounded-4 p-3">
        <div class="py-1 mb-3">
          <div class="d-flex justify-content-end mb-3">
            <button
              id="documentDownloadModalCloseBtn"
              type="button"
              class="btn-close fs-7 p-0"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <ApiHandler v-if="documentId" :api-callback="onDownloadDocument">
            <MapGenerateTemplateModalGeneralNotification
              :on-click="closeModal"
            />
          </ApiHandler>
        </div>
      </div>
    </div>
  </div>
</template>
