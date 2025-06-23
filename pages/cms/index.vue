<script lang="ts">
import * as yup from "yup";
import { ErrorMessage, Field, Form as VeeForm, useForm } from "vee-validate";

export default defineNuxtComponent({
  components: {
    VeeForm,
    ErrorMessage,
    Field,
  },
  setup() {
    definePageMeta({
      layout: "empty",
    });
    useHead({
      title: "NbS Tools: Admin Login",
    });

    const form = useForm({
      initialValues: { password: "" },
      validationSchema: yup.object().shape({
        password: yup.string().required("Password can`t be empty"),
      }),
    });

    return {
      form,
    };
  },
  data() {
    return {
      isLoading: false,
      errMessage: null as null | string,
    };
  },
  mounted() {
    const code = sessionStorage.getItem("cms");
    // if (code === this.cmsValue) this.$router.push("/cms/dashboard");
    if (!code) return;

    $fetch("/api/cms/auth/verify-cms", {
      method: "POST",
      body: {
        hash: code,
      },
    })
      .then(() => {
        this.$router.push("/cms/dashboard");
      })
      .catch((e) => {
        console.log("error", e);
        sessionStorage.removeItem("cms");
      });
  },
  methods: {
    onSubmit(e: Event) {
      e.preventDefault();
      this.form
        .submitForm()
        .then(async () => {
          if (Object.keys(this.form.errors.value).length === 0) {
            // const test = await hash(this.form.values.password, saltRounds);

            const res = await $fetch("/api/cms/auth/verify-cms", {
              method: "POST",
              body: {
                password: this.form.values.password,
              },
            });

            sessionStorage.setItem("cms", res?.body.hash);
            this.$router.push("/cms/dashboard");

            // if (this.form.values.password !== this.cmsPassword) {
            //   this.$data.errMessage = "Password invalid!";
            // } else {
            //   // sessionStorage.setItem(this.cmsKey, this.cmsValue);
            //   this.$router.push("/cms/dashboard");
            // }
          }
        })
        .catch((e) => {
          console.log("errorr", e.message);
          this.$data.errMessage = "Password invalid!";
        });
    },
  },
});
</script>

<template>
  <section class="min-vh-100 bg-content all-center">
    <div class="bg-white rounded-3 shadow py-4 px-5 w-100 max-w-xs">
      <h5 class="text-center mb-4">Admin Login</h5>
      <form @submit="onSubmit">
        <div class="mb-3">
          <label for="password" class="mb-1 fs-8">Password</label><br />
          <Field
            id="password"
            name="password"
            placeholder="********"
            type="password"
            class="form-control form-control-sm"
            autocomplete="current-password"
          />
          <ErrorMessage name="password" class="text-danger fs-9" />
        </div>
        <div class="text-danger fs-8 mb-3">{{ $data.errMessage }}</div>
        <button
          class="btn btn-green-primary btn-sm w-100 rounded-pill"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped lang="scss">
.bg-content {
  background-image: url("assets/images/forgot-password-bg.jpeg");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
}
</style>
