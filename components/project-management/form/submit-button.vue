<script lang="ts">
import { GenericObject, SubmissionContext } from "vee-validate";
import _ from "lodash";
import {
  CCBSection1Data,
  CCBSection2Data,
  CCBSection3Data,
  CCBSection4Data,
  CCBSection5Data,
} from "./ccb";

export default defineNuxtComponent({
  props: {
    isLoading: { type: Boolean, required: true },
    errMessage: { type: String as PropType<string | null>, required: true },
    values: { type: Object as PropType<GenericObject>, required: true },
    query: {
      type: Object as PropType<
        | CCBSection1Data
        | CCBSection2Data
        | CCBSection3Data
        | CCBSection4Data
        | CCBSection5Data
        | undefined
      >,
      required: true,
    },
    onSave: {
      type: Function as PropType<
        (
          values: GenericObject,
          actions?: SubmissionContext<GenericObject>,
          cbSuccess?: () => void,
        ) => void
      >,
      required: true,
    },
  },
  setup() {
    const route = useRoute();
    const currentSection = Number(route.params.no);

    return {
      currentSection,
      _,
    };
  },
  methods: {
    onNext() {
      const navigate = () => {
        if (this.currentSection === 5) {
          const el = document.getElementById("preview-button");
          el?.click();
        } else {
          const path = `/project-management/form/${this.$route.params.template}/${this.currentSection + 1}`;

          navigateTo({
            path,
            query: {
              project_id: this.$route.query.project_id,
              document_id: this.$route.query.document_id,
            },
          });
        }
      };
      if (_.isEqual(this.$props.query, this.$props.values)) {
        navigate();
      } else {
        this.$props.onSave(this.$props.values, undefined, navigate);
      }
    },
  },
  computed: {
    isDisabled() {
      return _.isEqual(this.$props.query, this.$props.values);
    },
  },
});
</script>

<template>
  <div class="p-2 position-sticky bottom-0 bg-neutral-100">
    <div
      v-if="errMessage"
      class="bg-error-100 rounded-3 px-3 py-2 all-center mb-3 text-error-500"
    >
      <p class="fs-9 fw-light">
        <NbsIconMapTriangleWarning filled class="fs-6" /> {{ errMessage }}
      </p>
    </div>
    <div class="d-flex align-items-center gap-3">
      <button
        :id="`project-form-submit-button-${currentSection}`"
        class="btn btn-outline-green-primary w-100 rounded-pill fs-8 fw-medium"
        type="submit"
        :disabled="isLoading || isDisabled"
      >
        Save the Draft
      </button>
      <button
        type="button"
        class="btn btn-green-primary w-100 rounded-pill fs-8 fw-medium"
        :disabled="isLoading"
        @click="onNext"
      >
        {{ currentSection === 5 ? "Generate Document" : "Next" }}
      </button>
    </div>
  </div>
</template>
