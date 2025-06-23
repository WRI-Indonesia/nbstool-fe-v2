<script lang="ts">
import Popper from "vue3-popper";
import { Field, ErrorMessage, FieldArray } from "vee-validate";
import CustomCheckbox from "./badge-checkbox.vue";

export default defineNuxtComponent({
  props: {
    config: {
      type: Object,
      required: true,
    },
  },
  methods: {
    inputType(str: string) {
      if (str === "input") return "text";
      if (str === "date") return "date";
      if (str === "date-range") return "date";
      if (str === "textarea") return "textarea";
      if (str === "number") return "number";
      if (str === "radio") return "radio";
    },
    asType(str: string) {
      if (str === "textarea") return "textarea";
      if (str === "select") return "select";
      return "input";
    },
  },
  components: {
    Popper,
    Field,
    CustomCheckbox,
    ErrorMessage,
    FieldArray,
  },
});
</script>

<template>
  <div v-if="config.fieldOnly">
    <div
      v-if="config.type === 'select'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        :as="asType(config.type)"
        class="form-control"
      >
        <option hidden disabled selected value>{{ config.placeholder }}</option>
        <option
          v-for="item in config.option_list"
          :key="`province-${config.id}-${item.value}`"
        >
          {{ item.label }}
        </option>
      </Field>
      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>

    <div
      v-else-if="config.type === 'meetings-stakeholder'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <div class="mb-4 d-flex flex-column gap-2">
        <label
          :for="config.meeting_id"
          class="fs-8 fw-regular text-neutral-700 lh-145"
        >
          What type of meetings or dicussion used to engage with stakeholders?
        </label>
        <div
          v-for="option in config.meetings_list"
          :key="`${config.meeting_id}-${option.value}`"
          class="form-check d-flex flex-row gap-2 align-items-center pointer"
        >
          <Field
            :id="`${config.id}-${option.value}`"
            :name="config.meeting_id"
            type="checkbox"
            class="form-check-input pointer"
            :value="option.value"
          />
          <label
            :for="`${config.id}-${option.value}`"
            class="form-check-label fs-8 fw-medium text-neutral-900 pointer"
          >
            {{ option.label }}
          </label>
        </div>
        <Field
          :id="`${config.meeting_id}_other`"
          :name="`${config.meeting_id}_other`"
          type="text"
          class="form-control"
          placeholder="if other, please specify"
        />
        <ErrorMessage :name="config.meeting_id" class="text-danger fs-9" />
        <ErrorMessage
          :name="`${config.meeting_id}_other`"
          class="text-danger fs-9"
        />
      </div>

      <div class="d-flex flex-column gap-2">
        <label
          :for="config.tools_id"
          class="fs-8 fw-regular text-neutral-700 lh-145"
        >
          What tools or materials used for the meetings or dicussions?
        </label>
        <div
          v-for="option in config.tools_list"
          :key="`${config.tools_id}-${option.value}`"
          class="form-check d-flex flex-row gap-2 align-items-center pointer"
        >
          <Field
            :id="`${config.tools_id}-${option.value}`"
            :name="config.tools_id"
            type="checkbox"
            class="form-check-input pointer"
            :value="option.value"
          />
          <label
            :for="`${config.tools_id}-${option.value}`"
            class="form-check-label fs-8 fw-medium text-neutral-900 pointer"
          >
            {{ option.label }}
          </label>
        </div>
        <Field
          :id="`${config.tools_id}_other`"
          :name="`${config.tools_id}_other`"
          type="text"
          class="form-control"
          placeholder="if other, please specify"
        />
        <ErrorMessage :name="config.tools_id" class="text-danger fs-9" />
        <ErrorMessage
          :name="`${config.tools_id}_other`"
          class="text-danger fs-9"
        />
      </div>
    </div>

    <div
      v-else-if="config.type === 'emission-reduction'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <div style="height: 0; display: none">
        <Field
          :id="`${config.id}-number`"
          :name="`${config.id}-number`"
          type="number"
          class="form-control"
          tabindex="-1"
        />
      </div>
      <FieldArray v-slot="{ fields, push }" :name="config.id">
        <div
          v-for="(item, index) in fields ?? [null, null, null]"
          :key="item.key"
          class="d-flex flex-row gap-2 align-items-center mb-2 pr-2"
        >
          <div class="col-4">
            <label
              :for="`${config.id}[${index}]`"
              class="fs-8 fw-regular text-neutral-700 lh-145"
            >
              {{ 2023 + index }}
            </label>
          </div>
          <div class="col-8">
            <div class="form-control d-flex flex-row align-items-center gap-2">
              <Field
                :id="`${config.id}[${index}]`"
                :name="`${config.id}[${index}]`"
                :required="config.required"
                type="number"
                class="border-0 form-control p-0"
                :placeholder="config.placeholder"
              />
              <span class="fs-9 fw-medium text-black">
                (tCO<sub>2</sub>e)
              </span>
            </div>
            <ErrorMessage
              :name="`${config.id}-${item}`"
              class="text-danger fs-9"
            />
          </div>
        </div>

        <button
          class="btn btn-green-primary rounded-pill mt-2 fs-8 px-4"
          type="button"
          @click="
            () => {
              push(null);
            }
          "
        >
          {{ config.addButtonText }}
        </button>
      </FieldArray>
    </div>

    <div
      v-else-if="config.type === 'file-upload'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <Field
        :id="config.id"
        v-slot="{ handleChange, handleBlur }"
        :name="config.id"
        :required="config?.required"
      >
        <input
          class="form-control"
          type="file"
          :accept="config.fileType"
          @change="handleChange"
          @blur="handleBlur"
        />
      </Field>
      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>

    <div
      v-else-if="config.type === 'badge-checkbox'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <CustomCheckbox
        v-for="item in config.options"
        :key="`${config.id}-${item.value}`"
        :name="config.id"
        :value="item.value"
      />
    </div>

    <div
      v-else-if="config.type === 'age-group'"
      :class="config.fieldWrapperClass || 'col-8 d-flex flex-column gap-2'"
    >
      <div class="d-flex flex-row align-items-end gap-2 pr-3">
        <div class="col-4">
          <p class="fs-9 fw-medium text-neutral-900 lh-145 mb-2">
            Children (0-12 years old)
          </p>
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.children_male_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Male
          </label>
          <Field
            :id="config.children_male_id"
            :name="config.children_male_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.children_male_id"
            class="text-danger fs-9"
          />
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.children_female_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Female
          </label>
          <Field
            :id="config.children_female_id"
            :name="config.children_female_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.children_female_id"
            class="text-danger fs-9"
          />
        </div>
      </div>
      <div class="d-flex flex-row align-items-end gap-2 pr-3">
        <div class="col-4">
          <p class="fs-9 fw-medium text-neutral-900 lh-145 mb-2">
            Teenagers (13-25 years old)
          </p>
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.teenager_male_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Male
          </label>
          <Field
            :id="config.teenager_male_id"
            :name="config.teenager_male_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.teenager_male_id"
            class="text-danger fs-9"
          />
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.teenager_female_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Female
          </label>
          <Field
            :id="config.teenager_female_id"
            :name="config.teenager_female_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.teenager_female_id"
            class="text-danger fs-9"
          />
        </div>
      </div>
      <div class="d-flex flex-row align-items-end gap-2 pr-3">
        <div class="col-4">
          <p class="fs-9 fw-medium text-neutral-900 lh-145 mb-2">
            Adults (26-45 years old)
          </p>
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.adult_male_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Male
          </label>
          <Field
            :id="config.adult_male_id"
            :name="config.adult_male_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage :name="config.adult_male_id" class="text-danger fs-9" />
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.adult_female_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Female
          </label>
          <Field
            :id="config.adult_female_id"
            :name="config.adult_female_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.adult_female_id"
            class="text-danger fs-9"
          />
        </div>
      </div>
      <div class="d-flex flex-row align-items-end gap-2 pr-3">
        <div class="col-4">
          <p class="fs-9 fw-medium text-neutral-900 lh-145 mb-2">
            Elder (46-65 years old)
          </p>
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.elder_male_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Male
          </label>
          <Field
            :id="config.elder_male_id"
            :name="config.elder_male_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage :name="config.elder_male_id" class="text-danger fs-9" />
        </div>
        <div class="d-flex flex-column col-4">
          <label
            :for="config.elder_female_id"
            class="text-neutral-700 fs-9 lh-145 mb-1"
          >
            Female
          </label>
          <Field
            :id="config.elder_female_id"
            :name="config.elder_female_id"
            type="number"
            class="form-control"
          />
          <ErrorMessage
            :name="config.elder_female_id"
            class="text-danger fs-9"
          />
        </div>
      </div>
    </div>

    <div
      v-else-if="config.type === 'legal'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <div class="">
        <label
          :for="config.legal_type_id"
          class="text-neutral-700 fs-9 lh-145 mb-1"
        >
          Legal Type
        </label>
        <Field
          :id="config.legal_type_id"
          :name="config.legal_type_id"
          :as="asType('select')"
          type="select"
          class="form-control"
          :value="config.legal_type"
          @input="
            (event) => {
              config.legal_type_input_callback(event);
            }
          "
        >
          <option hidden disabled selected value>
            - Select Social Forestry
          </option>
          <option
            v-for="item in config.legal_type_list"
            :key="`legal-type-${config.legal_type_id}-${item.value}`"
            :value="item.value"
          >
            {{ item.label }}
          </option>
        </Field>
        <ErrorMessage :name="config.legal_type_id" class="text-danger fs-9" />
      </div>
      <div v-if="config.legal_type !== 'Other'" class="">
        <label
          :for="config.legal_permission_id"
          class="text-neutral-700 fs-9 lh-145 mb-1"
        >
          Legal Permission
        </label>
        <Field
          :id="config.legal_permission_id"
          :name="config.legal_permission_id"
          :as="asType('select')"
          type="select"
          class="form-control"
          :value="config.legal_permission"
        >
          <!-- :class="`${config.province_list.length === 0 ? 'not-allowed' : ''}`"
          :disabled="config.province_list.length === 0" -->
          <option hidden disabled selected value>- Select Permission</option>
          <option
            v-for="item in config.legal_permission_list"
            :key="`province-${config.legal_permission_id}-${item.value}`"
            :value="item.value"
          >
            {{ item.label }}
          </option>
        </Field>
        <ErrorMessage
          :name="config.legal_permission_id"
          class="text-danger fs-9"
        />
      </div>
      <div v-else class="">
        <label
          :for="config.legal_other_id"
          class="text-neutral-700 fs-9 lh-145 mb-1"
        >
          Other
        </label>
        <Field
          :id="config.legal_other_id"
          :name="config.legal_other_id"
          type="text"
          class="form-control"
          placeholder="Please enter other legal permissions"
        />
        <ErrorMessage :name="config.legal_other_id" class="text-danger fs-9" />
      </div>
    </div>

    <div
      v-else-if="config.type === 'iterable-regulation'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-2 pr-2">
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.regulation_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Regulation Number
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.regulation_id}`"
                :name="`${config.id}[${index}].${config.regulation_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.title_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Title
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.title_id}`"
                :name="`${config.id}[${index}].${config.title_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.description_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Description
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.description_id}`"
                :name="`${config.id}[${index}].${config.description_id}`"
                type="textarea"
                as="textarea"
                class="form-control"
                placeholder="input your descriptive answer here"
              />
            </div>
          </div>
          <div
            v-if="config.approval"
            class="d-flex flex-row gap-2 align-items-center"
          >
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.approval_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Approval From
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.approval_id}`"
                :name="`${config.id}[${index}].${config.approval_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.date_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Date of Issueance
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.date_id}`"
                :name="`${config.id}[${index}].${config.date_id}`"
                type="date"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>

    <div
      v-else-if="config.type === 'iterable-illegal'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-2">
          <label
            :for="`${config.id}[${index}].${config.illegal_id}`"
            class="fs-8 fw-regular text-neutral-800 lh-145"
          >
            Illegal Activities {{ index + 1 }}
          </label>
          <div class="">
            <Field
              :id="`${config.id}[${index}].${config.illegal_id}`"
              :name="`${config.id}[${index}].${config.illegal_id}`"
              type="select"
              as="select"
              class="form-select"
            >
              <option hidden disabled selected value>
                - Select Illegal Activities
              </option>
              <option
                v-for="item in config.option_list"
                :key="`stakeholder-${config.id}-${item.value}`"
                :value="item.value"
              >
                {{ item.label }}
              </option>
            </Field>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>

    <div
      v-else-if="config.type === 'iterable-forest'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-3">
          <p class="fs-8 fw-medium text-neutral-800 lh-145">
            Site {{ index + 1 }}
          </p>
          <label
            :for="`${config.id}[${index}].${config.forest_id}`"
            class="fs-8 fw-regular text-neutral-800 lh-145"
          >
            Forest Type
          </label>
          <div class="">
            <Field
              :id="`${config.id}[${index}].${config.forest_id}`"
              :name="`${config.id}[${index}].${config.forest_id}`"
              type="select"
              as="select"
              class="form-select"
            >
              <option hidden disabled selected value>
                - Select Forest Type
              </option>
              <option
                v-for="item in config.option_list"
                :key="`forest-${config.id}-${item.value}`"
                :value="item.value"
              >
                {{ item.label }}
              </option>
            </Field>
          </div>
          <div class="d-flex flex-row gap-2">
            <div class="d-flex flex-column gap-2 w-100">
              <label
                :for="`${config.id}[${index}].${config.area_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Area (ha)
              </label>
              <div class="">
                <Field
                  :id="`${config.id}[${index}].${config.area_id}`"
                  :name="`${config.id}[${index}].${config.area_id}`"
                  type="number"
                  class="form-control"
                  placeholder="input number"
                />
              </div>
            </div>
            <div class="d-flex flex-column gap-2 w-100">
              <label
                :for="`${config.id}[${index}].${config.coverage_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Coverage (%)
              </label>
              <div class="">
                <Field
                  :id="`${config.id}[${index}].${config.coverage_id}`"
                  :name="`${config.id}[${index}].${config.coverage_id}`"
                  type="number"
                  class="form-control"
                  placeholder="input number"
                />
              </div>
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>

    <div
      v-else-if="config.type === 'date-range'"
      :class="config.fieldWrapperClass || 'col d-flex flex-row gap-3'"
    >
      <div class="col-4">
        <p class="fs-8 fw-regular lh-145 text-neutral-700">
          {{ config.text }}
        </p>
      </div>
      <div class="col-4">
        <label :for="config.start.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.start.label }}
        </label>
        <Field
          :id="config.start.id"
          :name="config.start.id"
          :required="config.start.required"
          type="date"
          class="form-control"
          :placeholder="config.start.placeholder"
        />
      </div>
      <div class="col-4">
        <label :for="config.end.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.end.label }}
        </label>
        <Field
          :id="config.end.id"
          :name="config.end.id"
          :required="config.end.required"
          type="date"
          class="form-control"
          :placeholder="config.end.placeholder"
        />
      </div>
    </div>

    <div
      v-else-if="config.type === 'inline-range'"
      :class="config.fieldWrapperClass || 'col-8 d-flex flex-row gap-3'"
    >
      <div class="col-4">
        <p class="fs-8 fw-regular lh-145 text-neutral-700">
          {{ config.text }}
        </p>
      </div>
      <div class="col-4">
        <label :for="config.start.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.start.label }}
        </label>
        <Field
          :id="config.start.id"
          :name="config.start.id"
          :required="config.start.required"
          :type="config.start.type"
          class="form-control"
          :placeholder="config.start.placeholder"
        />
      </div>
      <div class="col-4">
        <label :for="config.end.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.end.label }}
        </label>
        <Field
          :id="config.end.id"
          :name="config.end.id"
          :required="config.end.required"
          :type="config.end.type"
          class="form-control"
          :placeholder="config.end.placeholder"
        />
      </div>
    </div>

    <div
      v-else-if="config.type === 'inlines'"
      :class="
        config.fieldWrapperClass || 'col-8 d-flex flex-column gap-2 w-100 pr-2'
      "
    >
      <div
        v-for="item in config.configs"
        :key="item.id"
        class="d-flex flex-row gap-2"
      >
        <div class="col-6">
          <label class="text-neutral-700 fs-9 lh-145 mb-1">
            {{ item.text }}
          </label>
        </div>
        <div class="col-6">
          <Field
            :id="item.id"
            :name="item.id"
            :required="item.required"
            :type="item.type"
            class="form-control"
            :placeholder="item.placeholder"
          />
        </div>
      </div>
    </div>

    <div
      v-else-if="config.type === 'historical-def'"
      :class="config.fieldWrapperClass || ''"
    >
      <table class="text-neutral-700 text-center mb-2">
        <thead>
          <tr class="fs-8 fw-regular lh-145">
            <th rowspan="2">Year</th>
            <th></th>
            <th colspan="3">Peatland</th>
            <th></th>
            <th colspan="3">Non-peatland</th>
          </tr>
          <tr class="fs-9 fw-light lh-150">
            <th class="px-2"></th>
            <th>SDF (ha)</th>
            <th>SSF (ha)</th>
            <th>SMF (ha)</th>
            <th class="px-2"></th>
            <th>SDF (ha)</th>
            <th>SSF (ha)</th>
            <th>SMF (ha)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="year in config.years" :key="`${config.id}-${year}`">
            <th class="fs-9 fw-semibold lh-150">{{ year }}</th>
            <td></td>
            <td>
              <Field
                :id="`${config.id}-${year}-peatland-sdf`"
                :name="`${config.id}-${year}-peatland-sdf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}-${year}-peatland-ssf`"
                :name="`${config.id}-${year}-peatland-ssf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}-${year}-peatland-smf`"
                :name="`${config.id}-${year}-peatland-smf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td class="px-2"></td>
            <td>
              <Field
                :id="`${config.id}-${year}-nonpeat-sdf`"
                :name="`${config.id}-${year}-nonpeat-sdf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}-${year}-nonpeat-ssf`"
                :name="`${config.id}-${year}-nonpeat-ssf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}-${year}-nonpeat-smf`"
                :name="`${config.id}-${year}-nonpeat-smf`"
                type="text"
                class="form-control p-1"
              />
            </td>
          </tr>
        </tbody>
      </table>
      <div class="mt-3">
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SDF = secondary dryland forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SMF = secondary mangrove forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">SSF = secondary swamp forest</p>
      </div>
    </div>

    <div
      v-else-if="config.type === 'annual-projected-def'"
      :class="config.fieldWrapperClass || ''"
    >
      <table class="text-neutral-700 text-center mb-2">
        <thead>
          <tr class="fs-9 fw-regular lh-145">
            <th rowspan="2">Year</th>
            <th class="px-2"></th>
            <th>Stratum 1</th>
            <th>Stratum 2</th>
            <th>Stratum 3</th>
            <th class="px-2"></th>
            <th>Stratum 4</th>
            <th>Stratum 5</th>
            <th>Stratum 6</th>
          </tr>
          <tr class="fs-9 fw-light lh-150">
            <th class="px-2"></th>
            <th>SDF - No peat</th>
            <th>SDF - Peatland</th>
            <th>SMF - No peat</th>
            <th class="px-2"></th>
            <th>SMF - Peatland</th>
            <th>SSF - No peat</th>
            <th>SSF - Peatland</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(year, index) in config.years"
            :key="`${config.id}-${year}`"
          >
            <th class="fs-9 fw-semibold lh-150">{{ year }}</th>
            <td class="px-2"></td>
            <td>
              <Field
                :id="`${config.id}[${index}].nonpeat-sdf`"
                :name="`${config.id}[${index}].nonpeat-sdf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}[${index}].peatland-sdf`"
                :name="`${config.id}[${index}].peatland-sdf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}[${index}].nonpeat-smf`"
                :name="`${config.id}[${index}].nonpeat-smf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td class="px-2"></td>
            <td>
              <Field
                :id="`${config.id}[${index}].peatland-smf`"
                :name="`${config.id}[${index}].peatland-smf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}[${index}].nonpeat-ssf`"
                :name="`${config.id}[${index}].nonpeat-ssf`"
                type="text"
                class="form-control p-1"
              />
            </td>
            <td>
              <Field
                :id="`${config.id}[${index}].peatland-ssf`"
                :name="`${config.id}[${index}].peatland-ssf`"
                type="text"
                class="form-control p-1"
              />
            </td>
          </tr>
        </tbody>
      </table>
      <div class="mt-3">
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SDF = secondary dryland forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SMF = secondary mangrove forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">SSF = secondary swamp forest</p>
      </div>
    </div>

    <div
      v-else-if="config.type === 'agb-soc-estimate'"
      :class="config.fieldWrapperClass || ''"
    >
      <table class="text-neutral-700 text-center mb-2">
        <thead>
          <tr class="fs-9 fw-regular lh-145">
            <th>Stratum</th>
            <th class="px-1"></th>
            <th class="pb-1">AGB (tCO<sub>2</sub>e/ ha)</th>
            <th class="px-1"></th>
            <th class="pb-1">SOC (tCO<sub>2</sub>e/ ha)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SDF - No peat</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-sdf-agb`"
                :name="`${config.id}-nonpeat-sdf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-sdf-soc`"
                :name="`${config.id}-nonpeat-sdf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SDF - Peatland</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-sdf-agb`"
                :name="`${config.id}-peatland-sdf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-sdf-soc`"
                :name="`${config.id}-peatland-sdf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SMF - No peat</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-smf-agb`"
                :name="`${config.id}-nonpeat-smf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-smf-soc`"
                :name="`${config.id}-nonpeat-smf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SMF - Peatland</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-smf-agb`"
                :name="`${config.id}-peatland-smf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-smf-soc`"
                :name="`${config.id}-peatland-smf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SSF - No peat</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-ssf-agb`"
                :name="`${config.id}-nonpeat-ssf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-nonpeat-ssf-soc`"
                :name="`${config.id}-nonpeat-ssf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
          <tr>
            <th class="py-1 fs-9 fw-regular lh-145">SSF - Peatland</th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-ssf-agb`"
                :name="`${config.id}-peatland-ssf-agb`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
            <th></th>
            <th>
              <Field
                :id="`${config.id}-peatland-ssf-soc`"
                :name="`${config.id}-peatland-ssf-soc`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
            </th>
          </tr>
        </tbody>
      </table>
      <div class="mt-3">
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SDF = secondary dryland forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">
          SMF = secondary mangrove forest
        </p>
        <p class="fs-9 fw-semibold lh-150 pl-1">SSF = secondary swamp forest</p>
      </div>
    </div>

    <div
      v-else-if="config.type === 'village-population'"
      :class="
        config.fieldWrapperClass || 'col-8 d-flex flex-column gap-2 w-100'
      "
    >
      <div class="d-flex flex-row gap-2 align-items-end">
        <div class="col-5">
          <p class="text-neutral-700 fs-9 fw-light lh-150">Village</p>
        </div>

        <div class="col-7 d-flex flex-row gap-2 align-items-end">
          <div class="w-100">
            <p class="text-neutral-700 fs-9 fw-light lh-150">Man</p>
          </div>
          <div class="w-100">
            <p class="text-neutral-700 fs-9 fw-light lh-150">Woman</p>
          </div>
          <div class="w-100">
            <p class="text-neutral-700 fs-9 fw-light lh-150">
              Total Population
            </p>
          </div>
        </div>
      </div>

      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-row mt-2 gap-2 pr-2">
          <div class="col-5">
            <Field
              :id="`${config.id}[${index}].village`"
              :name="`${config.id}[${index}].village`"
              type="text"
              :placeholder="config.placeholder"
              class="form-control"
            />
            <ErrorMessage
              :name="`${config.id}[${index}].village`"
              class="text-danger fs-9"
            />
          </div>
          <div class="col-7 d-flex flex-row gap-2">
            <div class="">
              <Field
                :id="`${config.id}[${index}].man`"
                :name="`${config.id}[${index}].man`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
              <ErrorMessage
                :name="`${config.id}[${index}].man`"
                class="text-danger fs-9"
              />
            </div>
            <div class="">
              <Field
                :id="`${config.id}[${index}].woman`"
                :name="`${config.id}[${index}].woman`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
              <ErrorMessage
                :name="`${config.id}[${index}].woman`"
                class="text-danger fs-9"
              />
            </div>
            <div class="">
              <Field
                :id="`${config.id}[${index}].total_pop`"
                :name="`${config.id}[${index}].total_pop`"
                type="number"
                :placeholder="config.placeholder"
                class="form-control"
              />
              <ErrorMessage
                :name="`${config.id}[${index}].total_pop`"
                class="text-danger fs-9"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>

    <div
      v-else-if="config.type === 'community-monitoring'"
      :class="
        config.fieldWrapperClass || 'col-8 d-flex flex-column gap-2 w-100'
      "
    >
      <div class="d-flex flex-row gap-2 align-items-center">
        <div class="col-5th">
          <p class="text-neutral-700 fs-10 fw-semibold lh-150">
            Elements from Theory of Change
          </p>
        </div>
        <div class="col-4-5th">
          <div class="d-flex flex-row mt-2 gap-2">
            <div class="col-3">
              <p class="text-neutral-700 fs-10 fw-semibold lh-150">Variables</p>
            </div>
            <div class="col-3">
              <p class="text-neutral-700 fs-10 fw-semibold lh-150">
                Proposed Indicator
              </p>
            </div>
            <div class="col-3">
              <p class="text-neutral-700 fs-10 fw-semibold lh-150">
                Proposed Method
              </p>
            </div>
            <div class="col-3">
              <p class="text-neutral-700 fs-10 fw-semibold lh-150">
                Proposed Monitoring Frequency
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex flex-row gap-2">
        <div
          class="col-5th d-flex flex-column justify-content-center align-items-center pb-5"
        >
          <p class="text-neutral-700 fs-9 fw-light lh-150">Direct Threat</p>
        </div>
        <div class="col-4-5th">
          <ProjectManagementFormIterable
            v-slot="{ index }"
            :config="{ ...config, id: config.threat_id }"
          >
            <div class="d-flex flex-row mt-2 gap-2">
              <div class="col-3">
                <Field
                  :id="`${config.threat_id}[${index}].threat-variable`"
                  :name="`${config.threat_id}[${index}].threat-variable`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.threat_id}[${index}].threat-indicator`"
                  :name="`${config.threat_id}[${index}].threat-indicator`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.threat_id}[${index}].threat-proposed-method`"
                  :name="`${config.threat_id}[${index}].threat-proposed-method`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.threat_id}[${index}].threat-proposed-frequency`"
                  :name="`${config.threat_id}[${index}].threat-proposed-frequency`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>
            </div>
          </ProjectManagementFormIterable>
        </div>
      </div>

      <div class="d-flex flex-row gap-2">
        <div
          class="col-5th d-flex flex-column justify-content-center align-items-center pb-5"
        >
          <p class="text-neutral-700 fs-9 fw-light lh-150">Output</p>
        </div>
        <div class="col-4-5th">
          <ProjectManagementFormIterable
            v-slot="{ index }"
            :config="{ ...config, id: config.output_id }"
          >
            <div class="d-flex flex-row mt-2 gap-2">
              <div class="col-3">
                <Field
                  :id="`${config.output_id}[${index}].output-variable`"
                  :name="`${config.output_id}[${index}].output-variable`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.output_id}[${index}].output-indicator`"
                  :name="`${config.output_id}[${index}].output-indicator`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.output_id}[${index}].output-proposed-method`"
                  :name="`${config.output_id}[${index}].output-proposed-method`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>

              <div class="col-3">
                <Field
                  :id="`${config.output_id}[${index}].output-proposed-frequency`"
                  :name="`${config.output_id}[${index}].output-proposed-frequency`"
                  type="text"
                  :placeholder="config.placeholder"
                  class="form-control"
                />
              </div>
            </div>
          </ProjectManagementFormIterable>
        </div>
      </div>
    </div>

    <div
      v-else-if="config.type === 'iterable-species'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-row flex-wrap">
          <div class="col-6 d-flex flex-row gap-2 pr-2 mt-2">
            <div class="col-4 pl-2">
              <label
                class="text-neutral-700 fs-9 fw-light lh-150"
                :for="`${config.id}[${index}].site`"
              >
                Site
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].site`"
                :name="`${config.id}[${index}].site`"
                type="text"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-6 d-flex flex-row gap-2 pr-2 mt-2">
            <div class="col-4 pl-2">
              <label
                class="text-neutral-700 fs-9 fw-light lh-150"
                :for="`${config.id}[${index}].numbers`"
              >
                Numbers
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].numbers`"
                :name="`${config.id}[${index}].numbers`"
                type="text"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-6 d-flex flex-row gap-2 pr-2 mt-2">
            <div class="col-4 pl-2">
              <label
                class="text-neutral-700 fs-9 fw-light lh-150"
                :for="`${config.id}[${index}].species`"
              >
                Species
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].species`"
                :name="`${config.id}[${index}].species`"
                type="text"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-6 d-flex flex-row gap-2 pr-2 mt-2">
            <div class="col-4 pl-2">
              <label
                class="text-neutral-700 fs-9 fw-light lh-150"
                :for="`${config.id}[${index}].common-name`"
              >
                Common Name
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].common-name`"
                :name="`${config.id}[${index}].common-name`"
                type="text"
                class="form-control"
              />
            </div>
          </div>
          <div class="col-6 d-flex flex-row gap-2 pr-2 mt-2">
            <div class="col-4 pl-2">
              <label
                class="text-neutral-700 fs-9 fw-light lh-150"
                :for="`${config.id}[${index}].iucn`"
              >
                IUCN Status
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].iucn`"
                :name="`${config.id}[${index}].iucn`"
                type="text"
                class="form-control"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>

    <!-- 
      WITH LABEL
     -->

    <div v-else :class="config.fieldWrapperClass || 'col'">
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        class="form-control"
        :placeholder="config.placeholder"
        :as="asType(config.type)"
      />
      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>
  </div>

  <div v-else :class="config.containerClass || 'd-flex flex-row gap-4'">
    <label
      :for="config.id || ''"
      class="text-neutral-900 fs-8 fw-medium lh-145 col-4"
    >
      {{ `${config.question}${config.required ? "*" : ""}` }}
    </label>
    <div
      v-if="config.type === 'input' || config.type === 'textarea'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        :as="asType(config.type)"
        class="form-control"
        :placeholder="config.placeholder"
      />

      <p v-if="config.footnote" class="mt-2 fs-10 fw-medium text-neutral-600">
        {{ config.footnote }}
      </p>

      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>
    <div
      v-else-if="config.type === 'date'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        class="form-control"
        :placeholder="config.placeholder"
      />

      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>
    <div
      v-else-if="config.type === 'date-range'"
      :class="config.fieldWrapperClass || 'col d-flex flex-row gap-2 pr-2'"
    >
      <div class="col-6">
        <label :for="config.start.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.start.label }}
        </label>

        <Field
          :id="config.start.id"
          :name="config.start.id"
          :required="config.start.required"
          :type="inputType(config.type)"
          class="form-control"
          :placeholder="config.start.placeholder"
        />

        <ErrorMessage :name="config.start.id" class="text-danger fs-9" />
      </div>
      <div class="col-6">
        <label :for="config.end.id" class="text-neutral-700 fs-9 lh-145 mb-1">
          {{ config.end.label }}
        </label>
        <Field
          :id="config.end.id"
          :name="config.end.id"
          :required="config.end.required"
          :type="inputType(config.type)"
          class="form-control"
          :placeholder="config.end.placeholder"
        />
        <ErrorMessage :name="config.end.id" class="text-danger fs-9" />
      </div>
    </div>
    <div
      v-else-if="config.type === 'region-picker'"
      :class="config.fieldWrapperClass || 'col d-flex gap-2 pr-2'"
    >
      <div class="col-6">
        <label
          :for="config.country_id"
          class="text-neutral-700 fs-9 lh-145 mb-1"
        >
          Country
        </label>
        <Field
          :id="config.country_id"
          :name="config.country_id"
          as="select"
          type="select"
          class="form-control"
          :value="config.country_value"
          @input="
            (event) => {
              config.country_input_callback(event);
            }
          "
        >
          <option hidden disabled :selected="!config.country_value" value>
            - Select Country
          </option>
          <option
            v-for="item in config.country_list"
            :key="`country-${config.coutry_id}-${item}`"
            :value="item"
          >
            {{ item }}
          </option>
        </Field>

        <ErrorMessage :name="config.country_id" class="text-danger fs-9" />
      </div>
      <div
        class="col-6"
        :class="
          !config.country_value || config.province_list?.length > 0
            ? ''
            : 'visually-hidden'
        "
      >
        <label
          :for="config.province_id"
          class="text-neutral-700 fs-9 lh-145 mb-1"
        >
          Province
        </label>
        <Field
          :id="config.province_id"
          :name="config.province_id"
          as="select"
          type="select"
          class="form-control"
          :class="`${config.province_list.length === 0 ? 'not-allowed' : ''}`"
          :value="config.province_value"
          :disabled="config.province_list.length === 0"
        >
          <option hidden disabled selected value>- Select Province</option>
          <option
            v-for="item in config.province_list"
            :key="`province-${config.province_id}-${item}`"
            :value="item"
          >
            {{ item }}
          </option>
        </Field>

        <ErrorMessage :name="config.province_id" class="text-danger fs-9" />
      </div>
    </div>
    <div
      v-else-if="config.type === 'radio'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <div
        v-for="option in config.options"
        :key="`${config.id}-${option.value}`"
        class="form-check form-check-inline"
      >
        <Field
          :id="`${config.id}-${option.value}`"
          :name="config.id"
          :type="inputType(config.type)"
          class="form-check-input pointer"
          :value="option.value"
        />
        <label
          :for="`${config.id}-${option.value}`"
          class="form-check-label fs-8 fw-medium text-neutral-900 pointer"
        >
          {{ option.label }}
        </label>
      </div>
      <br />
      <ErrorMessage :name="config.id" class="text-danger fs-9" />
    </div>
    <div
      v-else-if="config.type === 'select'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        :as="asType(config.type)"
        class="form-control"
      >
        <option hidden disabled selected value>{{ config.placeholder }}</option>
        <option
          v-for="item in config.option_list"
          :key="`province-${config.id}-${item.value}`"
        >
          {{ item.label }}
        </option>
      </Field>
    </div>
    <div
      v-else-if="config.type === 'iterable'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <slot :index="index"></slot>
      </ProjectManagementFormIterable>
    </div>
    <div
      v-else-if="config.type === 'iterable-stakeholder'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-2 rounded-3 prop-item p-4">
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.stakeholder_id}`"
                class="fs-8 fw-medium text-neutral-800 lh-145"
              >
                Stakeholder Cluster
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.stakeholder_id}`"
                :name="`${config.id}[${index}].${config.stakeholder_id}`"
                type="select"
                as="select"
                class="form-select"
              >
                <option hidden disabled selected value>
                  - Select Stakeholder
                </option>
                <option
                  v-for="item in config.option_list"
                  :key="`stakeholder-${config.id}-${item.value}`"
                  :value="item.value"
                >
                  {{ item.label }}
                </option>
              </Field>
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.actor_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Actor / Group / Institution
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.actor_id}`"
                :name="`${config.id}[${index}].${config.actor_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.right_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Rights
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.right_id}`"
                :name="`${config.id}[${index}].${config.right_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.interest_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Interest
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.interest_id}`"
                :name="`${config.id}[${index}].${config.interest_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.role_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Role
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.role_id}`"
                :name="`${config.id}[${index}].${config.role_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>
    <div
      v-else-if="config.type === 'iterable-team-member'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-2 rounded-3 prop-item p-4">
          <div class="d-flex flex-row gap-2 align-items-center">
            <p class="fs-8 fw-medium text-neutral-800 lh-145">
              Team Member {{ index + 1 }}
            </p>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.name_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Name
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.name_id}`"
                :name="`${config.id}[${index}].${config.name_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.position_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Position
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.position_id}`"
                :name="`${config.id}[${index}].${config.position_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.organization_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Organization
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.organization_id}`"
                :name="`${config.id}[${index}].${config.organization_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.role_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Role / Qualification
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.role_id}`"
                :name="`${config.id}[${index}].${config.role_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>
    <div
      v-else-if="config.type === 'iterable-regulation'"
      :class="config.fieldWrapperClass || 'col'"
    >
      <ProjectManagementFormIterable v-slot="{ index }" :config="config">
        <div class="d-flex flex-column gap-2 pr-2">
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.regulation_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Regulation Number
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.regulation_id}`"
                :name="`${config.id}[${index}].${config.regulation_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.title_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Title
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.title_id}`"
                :name="`${config.id}[${index}].${config.title_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.description_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Description
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.description_id}`"
                :name="`${config.id}[${index}].${config.description_id}`"
                type="textarea"
                as="textarea"
                class="form-control"
                placeholder="input your descriptive answer here"
              />
            </div>
          </div>
          <div
            v-if="config.approval"
            class="d-flex flex-row gap-2 align-items-center"
          >
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.approval_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Approval From
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.approval_id}`"
                :name="`${config.id}[${index}].${config.approval_id}`"
                type="text"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
          <div class="d-flex flex-row gap-2 align-items-center">
            <div class="col-4">
              <label
                :for="`${config.id}[${index}].${config.date_id}`"
                class="fs-8 fw-regular text-neutral-800 lh-145"
              >
                Date of Issueance
              </label>
            </div>
            <div class="col-8">
              <Field
                :id="`${config.id}[${index}].${config.date_id}`"
                :name="`${config.id}[${index}].${config.date_id}`"
                type="date"
                class="form-control"
                placeholder="Fill the answer"
              />
            </div>
          </div>
        </div>
      </ProjectManagementFormIterable>
    </div>
    <!-- <div
      v-else-if="config.type === 'select'"
      :class="config.fieldWrapperClass || 'col-8'"
    >
      <Field
        :id="config.id"
        :name="config.id"
        :required="config.required"
        :type="inputType(config.type)"
        class="form-control"
        :placeholder="config.placeholder"
      />
    </div> -->
  </div>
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

.col-5th {
  width: calc(20% - 0.5rem);
}

.col-4-5th {
  width: calc(80% - 0.5rem);
}
</style>
