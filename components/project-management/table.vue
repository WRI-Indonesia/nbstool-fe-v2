<script lang="ts">
import { IProject } from "./models";
import { showModal } from "@/utils/helper";

export default defineNuxtComponent({
  props: {
    projects: { type: Object as PropType<IProject[]>, default: [] },
  },
  data() {
    return {
      search: "",
      currentProject: null as IProject | null,
    };
  },
  methods: {
    onSubmitPreview(project: IProject) {
      this.$data.currentProject = project;
      showModal("projectDocumentsModal");
    },
    resetProject() {
      this.$data.currentProject = null;
    },
  },
  mounted() {
    const el = document.getElementById("projectDocumentsModal");
    const deleteEl = document.getElementById("deleteProjectModal");
    const editEl = document.getElementById("editProjectModal");
    if (el) {
      el.addEventListener(
        "hidden.bs.modal",
        () => (this.currentProject = null),
      );
    }
    if (deleteEl) {
      deleteEl.addEventListener(
        "hidden.bs.modal",
        () => (this.currentProject = null),
      );
    }
    if (editEl) {
      editEl.addEventListener(
        "hidden.bs.modal",
        () => (this.currentProject = null),
      );
    }
  },
  unmounted() {
    const el = document.getElementById("projectDocumentsModal");
    if (el) {
      el.removeEventListener(
        "hidden.bs.modal",
        () => (this.currentProject = null),
      );
    }
  },
  computed: {
    filteredProjects() {
      return this.projects.filter(
        (project) =>
          project.project_name
            ?.toLowerCase()
            .includes(this.search.toLowerCase()) ||
          project.aoi_area
            .toString()
            .toLowerCase()
            .includes(this.search.toLowerCase()) ||
          project.aoi_country
            .toLowerCase()
            .includes(this.search.toLowerCase()) ||
          project.aoi_province
            .toLowerCase()
            .includes(this.search.toLowerCase()),
      );
    },
  },
});
</script>

<template>
  <section>
    <ProjectManagementEditProjectModal
      :current-project="currentProject"
      :reset-project="resetProject"
    />
    <ProjectManagementDeleteProjectModal
      :current-project="currentProject"
      :reset-project="resetProject"
    />
    <!--    <ProjectManagementCcbTemplate />-->
    <div
      id="projectDocumentsModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="projectDocumentsModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog modal-dialog-centered max-w-sm">
        <div class="modal-content rounded-4 p-3">
          <div class="py-1 mb-3">
            <div class="d-flex justify-content-end mb-3">
              <button
                id="projectDocumentsModalCloseBtn"
                type="button"
                class="btn-close fs-7 p-0"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <ProjectManagementDetail :current-project="currentProject" />
          </div>
        </div>
      </div>
    </div>
    <div class="bg-white p-3 rounded-3 shadow-sm mb-3">
      <div class="d-flex justify-content-between align-items-center gap-3 mb-3">
        <h5>{{ $t("projectManagement.landing.PM3") }}</h5>
        <div class="position-relative w-3xs">
          <input
            v-model="search"
            class="w-100 rounded-pill fs-9 search-bar"
            type="text"
            :placeholder="$t('projectManagement.landing.PM8')"
          />
          <NbsIconProjectManagementSearch
            class="fs-5 text-green-primary position-absolute start-0"
            style="margin-top: 8px; margin-left: 10px"
          />
          <button
            class="btn btn-sm btn-green-secondary position-absolute z-1 end-0 text-white rounded-pill fs-9"
            style="margin-top: 4px; margin-right: 5px"
          >
            {{ $t("projectManagement.landing.PM9") }}
          </button>
        </div>
      </div>
      <div class="table-responsive">
        <table class="table fs-9">
          <thead>
            <tr>
              <th class="text-neutral-600 min-w-4xs">
                {{ $t("projectManagement.landing.PM4") }}
              </th>
              <!-- <th class="text-neutral-600">Status</th> -->
              <th class="text-neutral-600 inline-block whitespace-nowrap">
                {{ $t("projectManagement.landing.PM5") }}
              </th>
              <th class="text-neutral-600 whitespace-nowrap">
                {{ $t("projectManagement.landing.PM6") }}
              </th>
              <!-- <th class="text-neutral-600 whitespace-nowrap">Last Edited</th> -->
              <th class="text-neutral-600 text-center">
                {{ $t("projectManagement.landing.PM7") }}
              </th>
              <!-- <th class="text-neutral-600 text-end" style="min-width: 140px">
                Review by Expert
              </th> -->
            </tr>
          </thead>
          <tbody>
            <!-- If user dont have project yet -->
            <tr v-if="!filteredProjects.length">
              <td colspan="7">
                <div
                  class="all-center flex-column text-center text-green-darker p-4"
                >
                  <NbsIconProjectManagementCircleWarning
                    filled
                    style="font-size: 50px"
                  />
                  <h6 class="mb-1">
                    {{ $t("projectManagement.landing.PM12") }}
                  </h6>
                  <p>{{ $t("projectManagement.landing.PM13") }}</p>
                </div>
              </td>
            </tr>
            <tr
              v-for="project in filteredProjects"
              v-else
              :key="project.project_id"
              class="align-middle"
            >
              <td
                class="text-green-darker fw-semibold text-decoration-underline"
              >
                <a
                  :href="'/project-management/project/' + project.project_id"
                  class="text-dark"
                >
                  {{ project.project_name }}
                </a>
              </td>
              <!-- <td>
                <div
                  class="btn btn-green-lighter btn-sm fs-9 text-green-secondary bg-green-lighter"
                  style="height: 28px"
                >
                  -
                </div>
              </td> -->
              <td>
                <div>{{ project.aoi_province }}</div>
                <div class="text-neutral-500 fs-10">
                  {{ project.aoi_country }}
                </div>
              </td>
              <td class="text-green-darker fw-semibold">
                {{ project.aoi_area }} ha
              </td>
              <!-- <td class="text-green-darker fw-semibold">-</td> -->
              <td>
                <div class="all-center gap-2">
                  <button
                    class="btn btn-sm btn-neutral-300 rounded-1 p-0"
                    style="height: 28px; width: 28px"
                    title="edit"
                    data-bs-toggle="modal"
                    data-bs-target="#editProjectModal"
                    @click="currentProject = project"
                  >
                    <NbsIconProjectManagementEdit
                      style="width: 16px; height: 16px"
                    />
                  </button>
                  <button
                    title="delete"
                    class="btn btn-sm btn-neutral-300 rounded-1 p-0"
                    style="height: 28px; width: 28px"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteProjectModal"
                    @click="currentProject = project"
                  >
                    <NbsIconProjectManagementTrash
                      style="width: 18px; height: 18px; margin-bottom: 2px"
                    />
                  </button>
                </div>
              </td>
              <!-- <td>
                <div class="d-flex justify-content-end">
                  <button
                    class="btn btn-sm btn-green-primary rounded-pill fs-9"
                    style="height: 28px"
                    @click="() => onSubmitPreview(project)"
                  >
                    Submit to review
                  </button>
                </div>
              </td> -->
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@import "@/assets/scss/_colors.scss";
.search-bar {
  padding: 8px 70px 8px 30px;
  border: 1px solid $neutral-300;
  outline: none;
  transition: border 0.2s;
}
.search-bar:focus {
  border: 1px solid $neutral-600;
}
</style>
