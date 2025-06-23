<script lang="ts">
import axios from "axios";
import * as XLSX from "xlsx";

export default defineNuxtComponent({
  props: {
    cmsUrl: { type: String, required: true },
    onChange: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      type: Function as PropType<(data: object[] | object[][]) => any>,
      required: true,
    },
    title: { type: String, required: true },
    sampleUrl: { type: String, required: true },
  },
  data() {
    return {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: null as any,
      isLoading: false,
    };
  },
  methods: {
    // !If you don't know about it, please don't touch it!
    handleFileUpload(event: Event) {
      const fileInput = event.target as HTMLInputElement;
      const file = fileInput.files?.[0];

      if (!file) {
        return;
      }
      const reader = new FileReader();

      reader.onload = (e) => {
        const result: object[] | object[][] = [];
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });

        workbook.SheetNames.forEach((sheetName) => {
          const temp: object[] = [];
          const sheet = workbook.Sheets[sheetName];
          const jsonData: (string | number)[][] = XLSX.utils.sheet_to_json(
            sheet,
            { header: 1, blankrows: false },
          );
          if (jsonData.length) {
            for (let i = 1; i < jsonData.length; i++) {
              const obj: { [key: string]: string | number } = {};
              for (let j = 0; j < jsonData[0]?.length; j++) {
                obj[jsonData[0][j]] = jsonData[i][j];
              }
              temp.push(obj);
            }
          }
          result.push(temp);
        });
        this.$data.data = this.$props.onChange(result);
      };

      reader.readAsArrayBuffer(file);
    },
    onSubmit() {
      if (!this.$data.data) return;
      this.isLoading = true;
      axios
        .put(`/api/cms/${this.cmsUrl}/${this.$i18n.locale}`, { ...this.data })
        .then(() => alert("success!"))
        .catch(() => alert("error!"))
        .finally(() => (this.isLoading = false));
    },
  },
});
</script>

<template>
  <form class="mb-4" @submit.prevent="onSubmit">
    <label :for="cmsUrl" class="form-label">{{ title }}</label>
    <div class="d-flex gap-3 align-items-center">
      <input
        :id="cmsUrl"
        type="file"
        class="form-control from-control-sm fs-9"
        accept=".xlsx, .xls"
        required
        @change="handleFileUpload"
      />
      <button
        type="submit"
        class="btn btn-green-primary ms-auto d-block btn-sm flex-1"
        :disabled="isLoading"
      >
        submit
      </button>
    </div>
    <a :href="sampleUrl" target="_blank" class="fs-9" download="">Download</a>
  </form>
</template>
