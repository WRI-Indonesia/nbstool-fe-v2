<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { renderAsync } from "docx-preview";
import { IProjectFrontServiceDocRead } from "~/components/project-management/form/preview/models";

export default defineNuxtComponent({
  setup() {
    definePageMeta({
      layout: "empty",
    });
    useHead({
      title: "NbS Tool: Document Preview",
    });
    const config = useRuntimeConfig();
    return {
      apiUrl: config.public.apiUrl,
    };
  },
  data() {
    return {
      content: "",
      isLoading: true,
    };
  },
  methods: {
    b64toBlob(b64Data: string, contentType = "", sliceSize = 512) {
      const byteCharacters = atob(b64Data);
      const byteArrays = [];

      for (
        let offset = 0;
        offset < byteCharacters.length;
        offset += sliceSize
      ) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);

        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
          byteNumbers[i] = slice.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
      }

      const blob = new Blob(byteArrays, { type: contentType });
      return blob;
    },
    getData() {
      const data = {
        document_id: Array.isArray(this.$route.params.id)
          ? JSON.stringify(this.$route.params.id)
          : this.$route.params.id,
      };
      return axios
        .get(
          `${this.apiUrl}/documents/docx?${new URLSearchParams(data).toString()}`,
        )
        .then((res: AxiosResponse<IProjectFrontServiceDocRead>) => {
          this.content = res.data.data;

          const htmlEl = document.getElementById("doc-viewer");

          if (htmlEl) {
            renderAsync(this.b64toBlob(this.content), htmlEl);
          }
        });
    },
    downloadFile() {
      axios
        .get(
          `${this.apiUrl}/documents/download/docx?${new URLSearchParams({ document_id: Array.isArray(this.$route.params.id) ? JSON.stringify(this.$route.params.id) : this.$route.params.id }).toString()}`,
          // {
          //   document_id: this.$route.params.id,
          // },
          {
            responseType: "blob",
          },
        )
        .then((res) => {
          const url = URL.createObjectURL(res.data);

          const a = document.createElement("a");
          a.style.display = "none";
          a.href = url;

          a.download = "CCB Project Documentation.docx";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        });
    },
  },
});
</script>

<template>
  <ApiHandler :api-callback="getData">
    <div class="max-w-md mx-auto py-4">
      <h1 class="text-center">Preview CCB by SCeNe Coalition</h1>
      <hr class="max-w-xs mx-auto border-2 opacity-100 mb-6" />

      <div class="position-relative">
        <div
          class="header-viewer d-flex flex-row justify-content-end position-sticky top-0 left-0 bg-primary-800 py-3 px-2 w-100"
        >
          <div
            class="btn btn-green-primary darken-hover-light"
            @click="downloadFile"
          >
            Download
          </div>
        </div>
        <div id="doc-viewer" class=""></div>
      </div>
    </div>
  </ApiHandler>
</template>

<style lang="scss">
.header-viewer {
  z-index: 100;
}
</style>
