<script lang="ts">
import { useForm } from "vee-validate";
import * as yup from "yup";
import { useRoute } from "vue-router";
import axios, { type AxiosResponse } from "axios";
import type { ApiResponseDto } from "~/models/api/api-response.dto";
import type { CookieDto } from "~/models/cms/cookie.dto";

export default defineNuxtComponent({
  async setup() {
    const route = useRoute();
    const lang = route.params.lang;

    const form = useForm({
      initialValues: {
        title: "",
        description: "",
        allowBtn: "",
        rejectBtn: "",
      },
      validationSchema: yup.object().shape({
        title: yup.string().required(),
        description: yup.string().required(),
      }),
    });

    const url = `/api/cookie/${lang}`;
    const { data, pending } = await useFetch<ApiResponseDto<CookieDto>>(url);
    if (data.value) form.setValues(data.value.result);

    const title = form.defineInputBinds("title");
    const description = form.defineInputBinds("description");
    const allowBtn = form.defineInputBinds("allowBtn");
    const rejectBtn = form.defineInputBinds("rejectBtn");

    return {
      lang,
      form,
      pending,
      title,
      description,
      allowBtn,
      rejectBtn,
    };
  },
  data() {
    return {
      isLoading: false,
    };
  },
  methods: {
    onSubmit(e: Event) {
      e.preventDefault();
      this.form.submitForm().then(() => {
        if (Object.keys(this.form.errors.value).length === 0) {
          this.$data.isLoading = true;
          axios
            .put(`/api/cookie/${this.lang}`, this.form.values)
            .then((res: AxiosResponse<ApiResponseDto<CookieDto>>) => {
              this.form.setValues(res.data.result);
              alert("Success");
            })
            .catch((e) => alert(e.message))
            .finally(() => (this.$data.isLoading = false));
        }
      });
    },
  },
});
</script>

<template>
  <section>
    <form @submit="onSubmit">
      <div class="mb-3">
        <label for="title">Title</label>
        <input
          id="title"
          name="title"
          v-bind="title"
          placeholder="Input title"
          class="form-control form-control-sm"
          :disabled="pending || isLoading"
        />
        <div class="fs-9 text-danger">
          {{ form.errors.value.title }}
        </div>
      </div>

      <div class="mb-3">
        <label for="description">Description</label>
        <textarea
          id="description"
          name="description"
          v-bind="description"
          placeholder="Input description"
          rows="4"
          class="form-control form-control-sm"
          :disabled="pending || isLoading"
        />
        <div class="fs-9 text-danger">
          {{ form.errors.value.description }}
        </div>
      </div>
      <div class="mb-3">
        <label for="allowBtn">Allow Button</label>
        <input
          id="allowBtn"
          name="allowBtn"
          v-bind="allowBtn"
          placeholder="Input allow button text"
          class="form-control form-control-sm"
          :disabled="pending || isLoading"
        />
        <div class="fs-9 text-danger">
          {{ form.errors.value.allowBtn }}
        </div>
      </div>
      <div class="mb-3">
        <label for="rejectBtn">Reject Button</label>
        <input
          id="rejectBtn"
          name="rejectBtn"
          v-bind="rejectBtn"
          placeholder="Input title"
          class="form-control form-control-sm"
          :disabled="pending || isLoading"
        />
        <div class="fs-9 text-danger">
          {{ form.errors.value.rejectBtn }}
        </div>
      </div>

      <div class="d-flex justify-content-end mt-4">
        <button
          type="submit"
          class="btn btn-sm btn-green-primary"
          :disabled="pending || isLoading"
          style="width: 100px"
        >
          <span
            v-if="pending || isLoading"
            class="spinner-border spinner-border-sm"
            role="status"
          ></span>
          <span v-else>Submit</span>
        </button>
      </div>
    </form>
  </section>
</template>
