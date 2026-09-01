<script lang="ts">
import { Polygon } from "ol/geom";
import GenerateTemplateModal from "~/components/map/generate-template-modal/index.vue";
import { newPolygonProvider } from "~/components/map/provider";

export default defineNuxtComponent({
  components: {
    GenerateTemplateModal,
  },
  setup() {
    useHead({
      title: "NbS Tool: Project Detail",
    });
  },
  data() {
    return {
      interventionType: [] as (
        | "Avoided Deforestation"
        | "Ecosystem Restoration"
      )[],
      polygon: null as Polygon | null,
    };
  },
  methods: {
    setInterventionType(
      val: ("Avoided Deforestation" | "Ecosystem Restoration")[],
    ) {
      this.interventionType = val;
    },
  },
  provide() {
    return {
      interventionType: computed(() => this.interventionType),
      setInterventionType: (
        val: ("Avoided Deforestation" | "Ecosystem Restoration")[],
      ) => {
        this.setInterventionType(val);
      },
      [newPolygonProvider as symbol]: computed(() => {
        const currentPolygon = this.$data.polygon;
        return {
          get: () => {
            return currentPolygon;
          },
          set: (polygon: Polygon) => {
            this.$data.polygon = polygon;
          },
        };
      }),
    };
  },
});
</script>

<template>
  <div>
    <MapGenerateTemplateModal />
    <div class="bg-neutral-100 pt-6 pb-5">
      <div class="max-w-lg w-100 mx-auto p-4 min-vh-100">
        <a
          class="fw-bold text-decoration-none text-green-darker fs-5"
          href="/project-management"
        >
          <Icon
            name="material-symbols:chevron-left"
            class="fs-3"
            style="margin-bottom: 2px"
          />
          {{ $t("projectManagement.detail.H1") }}
        </a>
        <ProjectManagementDetailTop class="my-3" />
        <ProjectManagementDetailBottom />
      </div>
    </div>
  </div>
</template>
