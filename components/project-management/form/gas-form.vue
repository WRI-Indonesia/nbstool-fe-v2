<script lang="ts">
import { Field } from "vee-validate";

export default defineNuxtComponent({
  components: {
    Field,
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
          : 'col-8 d-flex flex-column gap-3 w-100'
      "
    >
      <div class="d-flex flex-row">
        <div class="col-4">
          <label class="text-neutral-700 fs-9 lh-145 mb-1"> Gas: </label>
        </div>
        <div class="col-8">
          <p
            v-if="config.gas_name"
            class="fs-8 fw-regular lh-145 text-neutral-700"
          >
            {{ config.gas_name }}
          </p>
          <Field
            v-else
            :id="`${config.id}.gas_name`"
            :name="`${config.id}.gas_name`"
            type="text"
            class="form-control"
            placeholder="Other (please specify)"
          />
        </div>
      </div>
      <div class="d-flex flex-row">
        <div class="col-4">
          <label class="text-neutral-700 fs-9 lh-145 mb-1">
            Included or excluded
          </label>
        </div>
        <div class="col-8 d-flex flex-column gap-2">
          <div class="d-flex flex-row gap-2">
            <Field
              :id="`${config.id}.included`"
              :name="`${config.id}.included-excluded`"
              type="radio"
              class="form-check-input pointer"
              value="included"
            />
            <label
              :for="`${config.id}.included`"
              class="form-check-label fs-8 fw-medium text-neutral-900 pointer"
            >
              Included
            </label>
          </div>
          <div class="d-flex flex-row gap-2">
            <Field
              :id="`${config.id}.excluded`"
              :name="`${config.id}.included-excluded`"
              type="radio"
              class="form-check-input pointer"
              value="excluded"
            />
            <label
              :for="`${config.id}.excluded`"
              class="form-check-label fs-8 fw-medium text-neutral-900 pointer"
            >
              Excluded
            </label>
          </div>
        </div>
      </div>
      <div class="d-flex flex-row">
        <div class="col-4">
          <label class="text-neutral-700 fs-9 lh-145 mb-1">
            Justification*
          </label>
        </div>
        <div class="col-8">
          <Field
            :id="`${config.id}.justification`"
            :name="`${config.id}.justification`"
            type="textarea"
            as="textarea"
            required
            class="form-control"
            placeholder="input your descriptive answer here"
          />
        </div>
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
