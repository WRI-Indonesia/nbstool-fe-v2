<script lang="ts">
import { Field, ErrorMessage } from "vee-validate";

export default defineNuxtComponent({
  components: {
    Field,
    ErrorMessage,
  },
  props: {
    config: {
      type: Object,
      required: true,
    },
  },
});
</script>

<template>
  <section>
    <div
      :class="
        config?.fieldWrapperClass
          ? config?.fieldWrapperClass
          : 'p-3 rounded-3 prop-item d-flex flex-row flex-wrap gap-2'
      "
    >
      <div class="col-12">
        <label class="text-neutral-700 fs-9 lh-145 mb-1">
          Organization Name
        </label>
        <Field
          :id="`${config.org_id}`"
          :name="`${config.org_id}`"
          required
          type="text"
          class="form-control"
          placeholder="Organization name"
        />
        <ErrorMessage :name="config.org_id" class="text-danger fs-9" />
      </div>
      <div class="flex-grow-1 d-flex gap-2 pr-2">
        <div class="col-6">
          <label class="text-neutral-700 fs-9 lh-145 mb-1">
            Contact Name
          </label>
          <Field
            :id="`${config.contact_id}`"
            :name="`${config.contact_id}`"
            required
            type="text"
            class="form-control"
            placeholder="Name here"
          />
          <ErrorMessage :name="config.contact_id" class="text-danger fs-9" />
        </div>
        <div class="col-6">
          <label class="text-neutral-700 fs-9 lh-145 mb-1"> Email </label>
          <Field
            :id="`${config.email_id}`"
            :name="`${config.email_id}`"
            required
            type="text"
            class="form-control"
            placeholder="contact@mail.com"
          />
          <ErrorMessage :name="config.email_id" class="text-danger fs-9" />
        </div>
      </div>
      <ProjectManagementFormPhonePicker
        :phone-field-id="`${config.phone_id}`"
        :extension-id="`${config.extension_id}`"
      />
      <div class="row">
        <ErrorMessage v-slot="{ message }" :name="config.phone_id">
          <span class="text-danger fs-9">
            {{ message }}
          </span>
        </ErrorMessage>
        <ErrorMessage
          v-slot="{ message: extMessage }"
          :name="config.extension_id"
        >
          <span class="text-danger fs-9">
            {{ extMessage }}
          </span>
        </ErrorMessage>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
input {
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

::placeholder {
  color: var(--neutral-500, #a0abc0);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.not-allowed {
  cursor: not-allowed;
}

.prop-item {
  border: 1px dashed #a1a5b7;
}
</style>
