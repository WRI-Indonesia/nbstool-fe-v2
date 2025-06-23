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
    };
  },
  methods: {
    selectSection(section: number) {
      const navigate = () => {
        const path = `/project-management/form/${this.$route.params.template}/${section}`;
        navigateTo({
          path,
          query: {
            project_id: this.$route.query.project_id,
            document_id: this.$route.query.document_id,
          },
        });
      };

      if (_.isEqual(this.$props.query, this.$props.values)) {
        navigate();
      } else {
        this.$props.onSave(this.$props.values, undefined, navigate);
      }
    },
  },
  computed: {
    listButton() {
      return ["Basic Information", "General", "Climate", "Community", "Nature"];
    },
  },
});
</script>

<template>
  <section>
    <div class="d-flex flex-column gap-4">
      <!-- <div
        class="d-flex flex-column progress-section position-relative rounded-3 overflow-hidden"
      >
        <div class="d-flex flex-row justify-content-between p-4">
          <span class="fs-8 fw-medium text-primary-800">
            12% <span class="text-black">Completed</span>
          </span>
          <span class="fs-8 fw-bold text-neutral-600">
            80 / 440 <span class="fw-regular">questions is filled</span>
          </span>
        </div>
        <div class="progress-bar empty"></div>

        <div class="progress-bar"></div>
      </div> -->
      <div
        class="p-3 bg-white rounded-3 d-flex flex-column gap-3 mb-3 shadow-sm"
      >
        <button
          v-for="(btn, idx) in listButton"
          :key="btn"
          class="d-flex align-items-center gap-3 p-2 rounded-3 border-0 bg-white"
          :class="
            currentSection === idx + 1 ? '' : 'darken-hover-light bg-white'
          "
          :disabled="isLoading || currentSection === idx + 1"
          @click="() => selectSection(idx + 1)"
        >
          <div
            class="rounded-circle all-center border-1 border fw-bold fs-5"
            :class="
              currentSection === idx + 1
                ? 'bg-green-lighter border-green-primary text-green-primary'
                : 'bg-neutral-100 border-neutral-500 text-neutral-500'
            "
            style="width: 50px; height: 50px"
          >
            0{{ idx + 1 }}
          </div>
          <h5
            :class="
              currentSection === idx + 1
                ? 'text-green-primary'
                : 'text-neutral-500'
            "
          >
            {{ btn }}
          </h5>
        </button>
        <div
          v-if="errMessage"
          class="bg-error-100 rounded-3 px-3 py-2 all-center text-error-500"
        >
          <p class="fs-9 fw-light">
            <NbsIconMapTriangleWarning filled class="fs-6" /> {{ errMessage }}
          </p>
        </div>
      </div>
    </div>
    <div
      v-if="!!$route.query.document_id"
      class="bg-green-lighter rounded-3 download-section p-3 d-flex flex-column gap-4"
    >
      <h6 class="text-primary-800 fw-semibold">Download unfinished document</h6>
      <span class="text-neutral-600 fw-medium fs-9 lh-145">
        Document could be generated anyway without finishing the form
        completely. You can fill in manually by .docx or continuing fill the
        form in <u class="text-primary-700">project dashboard.</u>
      </span>

      <a
        id="preview-button"
        class="btn btn-green-primary w-100 rounded-pill d-flex flex-row justify-content-center align-items-center gap-2"
        :href="`/project-management/preview/${$route.query.document_id}`"
        target="_blank"
      >
        <p class="fs-8 fw-medium">Generate Document</p>
        <Icon name="mdi:tray-arrow-down" size="20px" />
      </a>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.progress-section {
  border-radius: 4px;
  background: var(--neutral-pure-white, #fff);
  box-shadow: 0px 4px 17px 0px rgba(0, 0, 0, 0.07);
}

.progress-bar {
  height: 6px;
  position: absolute;
  bottom: 0;
  width: 50%;
  background-color: rgba(7, 127, 104, 1);
}

.progress-bar.empty {
  width: 100%;
  background-color: rgba(205, 229, 225, 1);
}

.chapter-section {
  box-shadow: 0px 4px 17px 0px rgba(0, 0, 0, 0.07);
}

.chapter-number {
  width: 50px;
  height: 50px;
}

.chapter-item {
  opacity: 0.5;

  &.selected {
    opacity: 1;
  }
}

.download-section {
  border: 1px dashed var(--primary-600, #066653);
}
</style>
