<script lang="ts">
import axios from "axios";
import { IBindProjectRes } from "./modals";
import { useAuthStore } from "~/store/auth";
import { stageProvider, type TStageProvider } from "~/components/map/provider";

export default defineNuxtComponent({
  setup() {
    const auth = useAuthStore();
    const config = useRuntimeConfig();
    const queryClient = useQueryClient();

    const injectedStage = inject<TStageProvider>(stageProvider);

    return {
      auth,
      apiUrl: config.public.apiUrl,
      queryClient,
      injectedStage,
    };
  },
  data() {
    return {
      projectId: null as null | string,
      templateType: null as null | "GENERAL" | "CCB",
      isLoading: false,
      typeSelected: null as null | string,
      templateConfig: [
        {
          value: 1,
          title: "Summary",
        },
        {
          value: 2,
          title: "Project Area",
        },
        {
          value: 3,
          title: "Current Condition / Baseline Information",
        },
        {
          value: 4,
          title: "Potential Benefit Information",
        },
      ] as {
        value: number;
        title: string;
      }[],
      configValue: [1, 2, 3, 4],
      isCollapsedShown: false,
      timeout: null as null | number | NodeJS.Timeout,
    };
  },
  methods: {
    throttle(fn: Function, delay: number) {
      if (!this.$data.timeout) {
        fn();

        this.$data.timeout = setTimeout(() => {
          this.$data.timeout = null;
        }, delay);
      }
    },
    handleMoveToProjectDetail() {
      // const closeBtnEl = document.getElementById(
      //   "closeGenerateTemplateModalBtn",
      // ) as HTMLButtonElement;
      // closeBtnEl.click();
      this.templateType = null;
      this.queryClient.invalidateQueries({
        queryKey: ["project-documentation"],
      });
      this.$router.push(
        `/project-management/project/${this.projectId ?? this.$route.params.id}`,
      );
      this.projectId = null;
    },
    handleClickTemplate(type: "GENERAL" | "CCB") {
      this.throttle(() => {
        if (type === "GENERAL" || this.typeSelected === "GENERAL") {
          this.handleToggleCollapse();
        }

        if (type === "GENERAL") {
          if (this.typeSelected === "GENERAL") {
            this.typeSelected = null;
            return;
          }
          this.typeSelected = type;
        }
      }, 500);
    },
    handleTemplate(type: "GENERAL" | "CCB") {
      this.isLoading = true;
      // const closeBtnEl = document.getElementById(
      //   "closeGenerateTemplateModalBtn",
      // ) as HTMLButtonElement;
      if (!this.auth.getData().isLoggedIn) {
        this.auth.handleCurrent("LOGIN");
        this.auth.showModal();
        return;
      }
      let projectId = this.$route.params.id;
      axios
        .post<IBindProjectRes>(`${this.apiUrl}/projects/bind`, {
          session_id: this.auth.sessionId ?? projectId,
          user_id: Number(this.auth.getData().userId),
          template_type: type,
        })
        .then(async (res) => {
          if (type === "GENERAL") {
            await axios
              .post(`${this.apiUrl}/documents/feasibility`, {
                session_id: this.auth.sessionId ?? projectId,
                sections: [...this.configValue],
              })
              .then(() => {
                projectId = res.data.result.project_id;
                this.projectId = projectId;

                this.templateType = "GENERAL";
              })
              .finally(() => {
                this.isLoading = false;
              });

            return;
          }

          if (type === "CCB") {
            projectId = res.data.result.project_id;
            this.projectId = projectId;
            const documentId = res.data.result.document_id;

            this.queryClient.invalidateQueries({
              queryKey: ["project-documentation"],
            });

            // closeBtnEl.click();
            this.templateType = null;
            this.projectId = null;
            return this.$router.push(
              `/project-management/form/ccb/1?project_id=${projectId}&document_id=${documentId}`,
            );
          }
        })
        .catch((e) => alert(e))
        .finally(() => {
          this.isLoading = false;
        });
    },
    handleClick(val: number) {
      if (this.configValue.includes(val)) {
        this.configValue = this.configValue.filter((item) => item !== val);
        return;
      }
      let temp = [...this.configValue];
      temp.push(val);
      temp = temp.sort();

      this.configValue = temp;
    },
    handleSelectAll() {
      this.configValue = this.templateConfig.map((item) => item.value);
    },
    handleToggleCollapse() {
      if (this.isCollapsedShown) return;

      const button = document.createElement("button");
      button.setAttribute("type", "button");
      button.setAttribute("class", "d-none"); // Add 'd-none' class
      button.setAttribute("data-bs-toggle", "collapse");
      button.setAttribute("data-bs-target", "#templateSectionCollapse");

      // Add an event listener to click the button
      button.addEventListener("click", () => {
        // Remove the button from the "__nuxt" container
        const container = document.getElementById("__nuxt") as HTMLElement;
        container.removeChild(button);
      });

      // Append the button to the "__nuxt" container
      const container = document.getElementById("__nuxt") as HTMLElement;
      container.appendChild(button);

      // Programmatically trigger a click event on the button
      button.click();
    },
  },
});
</script>

<template>
  <section :class="templateType === null ? '' : 'd-none'">
    <div
      class="d-flex flex-column px-3 pt-4 pb-4"
      style="box-shadow: 0px 8px 10.8px 0px rgba(4, 76, 62, 0.02)"
    >
      <Breadcrumb
        :back-callback="
          () => {
            const curStage = injectedStage?.get();

            if (curStage && curStage > 0) injectedStage?.set(curStage - 1);
          }
        "
      />
    </div>
    <div class="py-4">
      <div v-if="isLoading" class="all-center w-100" style="min-height: 100px">
        <div class="spinner-border text-green-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
      <div v-else class="row px-4 pb-4-5">
        <div class="col-4">
          <button
            class="btn btn-neutral-100 rounded-3 py-5 text-center h-100 w-100 pointer template-type-button"
            :class="
              typeSelected === 'GENERAL'
                ? 'border border-1 border-primary-600 bg-white shadow'
                : ''
            "
            @click="
              () => {
                handleClickTemplate('GENERAL');
              }
            "
          >
            <h5 class="mb-1 text-primary-600">
              {{ $t("dataAnalyzer.documentStandardModal.DSM1") }}
            </h5>
            <p class="fs-9 text-neutral-600">
              {{ $t("dataAnalyzer.documentStandardModal.DSM2") }}
            </p>
          </button>
        </div>
        <div class="col-4">
          <button
            class="btn btn-neutral-100 rounded-3 py-5 text-center h-100 w-100 template-type-button"
            @click="
              () => {
                handleClickTemplate('CCB');
                handleTemplate('CCB');
              }
            "
          >
            <h5 class="mb-1 text-primary-600">
              {{ $t("dataAnalyzer.documentStandardModal.DSM3") }}
            </h5>
            <p class="fs-9 text-neutral-600">
              {{ $t("dataAnalyzer.documentStandardModal.DSM4") }}
            </p>
          </button>
        </div>
        <div class="col-4">
          <button
            class="btn btn-neutral-100 rounded-3 py-5 text-center h-100 darken-hover-light w-100 template-type-button"
            disabled
          >
            <h5 class="mb-1 text-primary-600">Other Template</h5>
            <p class="fs-9 text-neutral-600">
              Generate document using a template that can be used in country
              specific or other utilization purposes
            </p>
          </button>
        </div>
      </div>
      <!-- <div v-if="typeSelected === 'GENERAL'" class="mt-4 px-4"> -->
      <!-- v-if="typeSelected === 'GENERAL'" -->
      <div id="templateSectionCollapse" class="collapse">
        <div class="px-4">
          <!-- <hr class="border-neutral-400" /> -->
          <h6 class="text-neutral-800">
            Choose the section you would generate
          </h6>
          <div class="d-flex flex-column g-3 mt-2">
            <div
              v-for="conf in templateConfig"
              :key="`${conf.value}-${conf.title}`"
              class="form-check py-1"
            >
              <input
                :id="`section-${conf.title}`"
                class="form-check-input"
                type="checkbox"
                :checked="configValue.includes(conf.value) ? true : false"
                @click="handleClick(conf.value)"
              />
              <label
                class="form-check-label fs-8 fw-medium text-primary-600"
                :for="`section-${conf.title}`"
              >
                {{ conf.title }}
              </label>
            </div>
          </div>
          <div class="d-flex flex-row gap-2 px-4 mb-2 mt-4 fs-8">
            <!-- <button
              class="col-6 btn btn-outline-green-primary rounded-pill"
              @click="handleSelectAll"
            >
              Select All
            </button>
            <button
              class="col-6 btn btn-green-primary rounded-pill"
              :disabled="configValue.length === 0"
              @click="
                () => {
                  handleClickTemplate('GENERAL');
                  handleTemplate('GENERAL');
                }
              "
            >
              Download General Template
            </button> -->

            <button
              class="btn btn-sm btn-outline-green-primary w-100 rounded-pill mb-2"
              @click="handleSelectAll"
            >
              Select All
            </button>
            <button
              :disabled="configValue.length === 0"
              class="btn btn-sm btn-green-primary w-100 rounded-pill mb-2"
              @click="
                () => {
                  handleClickTemplate('GENERAL');
                  handleTemplate('GENERAL');
                }
              "
            >
              Download General Template
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section :class="templateType === 'GENERAL' ? 'p-4-5' : 'd-none'">
    <MapGenerateTemplateModalGeneralNotification
      :on-click="handleMoveToProjectDetail"
    />
  </section>
  <!-- <section
    id="generateTemplateModal"
    class="modal fade"
    tabindex="-1"
    aria-labelledby="currentConditionDetailModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div
          class="modal-header justify-content-center position-relative border-bottom-0 pt-4"
        >
          <h5
            v-if="templateType === null"
            id="generateTemplateLabel"
            class="modal-title"
          >
            {{ $t("dataAnalyzer.documentStandardModal.O1") }}
            <Icon name="ph:info" style="margin-bottom: 2" />
          </h5>

          <div class="position-absolute pr-3 end-0">
            <button
              id="closeGenerateTemplateModalBtn"
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
        </div>
        <div class="modal-body px-md-6 px-3">
          HERE
        </div>
      </div>
    </div>
  </section> -->
</template>

<style lang="scss" scoped>
.form-check-input:checked {
  background-color: green;
  border: green;
}

.template-type-button {
  &:disabled {
    background-color: var(--neutral-400, #cdd5e0);
    cursor: not-allowed;
  }

  &:hover {
    background-color: var(--white, #ffffff);
    box-shadow: var(--bs-box-shadow) !important;
  }
}
</style>
