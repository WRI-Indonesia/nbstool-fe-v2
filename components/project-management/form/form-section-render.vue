<script lang="ts">
export default defineNuxtComponent({
  props: {
    config: {
      type: Object,
      required: true,
    },
    custom: {
      type: Array<Object>,
      required: false,
    },
  },
  methods: {
    isFormRenderType(str: string) {
      const arr = [
        "textarea",
        "number",
        "badge-checkbox",
        "age-group",
        "file-upload",
        "emission-reduction",
        "meetings-stakeholder",
        "iterable-regulation",
        "iterable-illegal",
        "iterable-forest",
        "date-range",
        "inline-range",
        "inlines",
        "historical-def",
        "annual-projected-def",
        "agb-soc-estimate",
        "village-population",
        "community-monitoring",
        "iterable-species",
      ];
      return arr.includes(str);
    },
  },
});
</script>

<template>
  <section>
    <div :class="config.containerClass || 'd-flex flex-row gap-4'">
      <!-- :for="config.id || ''" -->
      <label class="text-neutral-900 fs-8 fw-medium lh-145 col-4">
        {{ `${config.question}${config.required ? "*" : ""}` }}
      </label>

      <div :class="config.fieldWrapperClass || 'col'">
        <div
          :class="
            config?.fieldWrapperClass
              ? config?.fieldWrapperClass
              : 'p-3 rounded-3 prop-item d-flex flex-column gap-4'
          "
        >
          <div v-for="field in config.fields" :key="field.id" class="">
            <p
              v-if="field.type === 'title'"
              class="fs-8 fw-medium text-neutral-900 lh-145"
            >
              {{ field.text }}
            </p>
            <div
              v-else-if="field.type === 'information'"
              class="d-flex flex-column gap-2"
            >
              <p class="text-neutral-900 fw-medium fs-8 lh-145">
                {{ field.text }}
              </p>
              <div
                class="p-3 pb-0 information-container rounded-3 position-relative"
              >
                <Icon
                  class="position-absolute top-0 end-0 m-2"
                  name="ph:info"
                  size="20px"
                />

                <p class="text-neutral-900 fs-9 fw-semibold lh-145 pr-2">
                  {{ field.title }}
                </p>
                <div>
                  <ul class="text-neutral-700 fs-9 fw-regular lh-145 pl-3 mt-1">
                    <li
                      v-for="item in field.text_items"
                      :key="item"
                      class="mb-2"
                    >
                      {{ item }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              v-else-if="field.type === 'how-to'"
              class="d-flex flex-column gap-2"
            >
              <div class="p-3 pb-0 how-container rounded-3">
                <div class="d-flex flex-row gap-2 mb-3">
                  <Icon
                    class="ml-1"
                    name="mdi:help-circle-outline"
                    size="20px"
                  />
                  <p class="text-neutral-900 fw-medium fs-8 lh-145">
                    {{ field.text }}
                  </p>
                </div>
                <div
                  v-for="item in field.steps"
                  :key="item.title"
                  class="d-flex flex-column gap-3 mb-3"
                >
                  <p class="text-neutral-900 fs-9 fw-semibold lh-145">
                    STEP {{ item.no }}. {{ item.title }}
                  </p>
                  <p class="text-neutral-700 fs-9 fw-regular lh-145">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </div>
            <p
              v-else-if="field.type === 'caption'"
              class="fs-9 fw-regular text-neutral-600 lh-145"
            >
              {{ field.text }}
            </p>
            <div
              v-else-if="isFormRenderType(field.type)"
              class="d-flex flex-column gap-2"
            >
              <label
                v-if="field.text"
                :class="
                  field?.label_class
                    ? field?.label_class
                    : 'text-neutral-800 fs-8 fw-regular lh-145'
                "
              >
                {{ `${field.text}` }}
              </label>
              <ProjectManagementFormRender
                :config="{
                  ...field.config,
                  ...custom?.[field?.config.custom_input_index],
                }"
              />
              <p v-if="field.footnote" class="fs-10 fw-medium text-neutral-600">
                {{ field.footnote }}
              </p>
            </div>
            <div
              v-else-if="field.type === 'legal'"
              class="d-flex flex-column gap-2"
            >
              <ProjectManagementFormRender
                :config="{
                  ...field.config,
                  ...custom?.[field.config.custom_input_index],
                }"
              />
            </div>
            <div
              v-else-if="field.type === 'gas-section'"
              class="d-flex flex-column gap-3"
            >
              <div v-for="config in field.configs" :key="config.id">
                <p class="fs-8 fw-medium text-neutral-900 lh-145">
                  Site {{ config.no }}: {{ config.name }}
                </p>
                <ProjectManagementFormGasSection
                  class="ml-2 mt-2"
                  :config="{
                    ...config,
                    addButtonText: 'Add other gas',
                    starting: 0,
                  }"
                />
              </div>
            </div>
          </div>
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

.information-container {
  background-color: rgba(255, 244, 244, 1);
  border: 1px dashed rgba(243, 42, 42, 1);
}

.how-container {
  background-color: rgba(255, 244, 244, 1);
  border: 1px dashed rgba(243, 42, 42, 1);
}
</style>
