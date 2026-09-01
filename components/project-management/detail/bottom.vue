<script lang="ts">
import axios, { AxiosError, AxiosResponse } from "axios";
import { Polygon, Geometry } from "ol/geom";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { IProjectDetailConditionAndBenefit } from "./models";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";
import {
  benefitProvider,
  climateProvider,
  natureProvider,
  peopleProvider,
  polygonProvider,
  siteInformationProvider,
  vectorLayerProvider,
} from "~/components/map/provider";
import { ClimateDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import { NatureDto } from "~/components/map/data-analyzer/3-current-condition/nature";
import { PeopleDto } from "~/components/map/data-analyzer/3-current-condition/people";
import { SiteInformationDto } from "~/components/map/data-analyzer/3-current-condition/site-information";

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const route = useRoute();

    return {
      apiUrl: config.public.apiUrl,
      projectId: route.params.id,
    };
  },
  data() {
    const source = new VectorSource({ wrapX: false });
    const vectorLayer = new VectorLayer({ source });
    return {
      currentNav: "SITE_INFORMATION" as
        | "SITE_INFORMATION"
        | "PEOPLE"
        | "CLIMATE"
        | "NATURE",
      siteInformation: null as SiteInformationDto | null,
      polygon: null as Polygon | null,
      vectorLayer: vectorLayer as VectorLayer<VectorSource<Geometry>>,
      people: null as PeopleDto | null,
      nature: null as NatureDto | null,
      climate: null as ClimateDto | null,
      benefit: null as BenefitDto | null,
      isLoading: true,
      errMsg: null as string | null,
    };
  },
  provide() {
    return {
      [benefitProvider as symbol]: computed(() => {
        const benefit = this.$data.benefit;
        return {
          get: () => benefit,
          set: (benefit: BenefitDto) => (this.$data.benefit = benefit),
        };
      }),
      [siteInformationProvider as symbol]: computed(() => {
        const siteInformation = this.$data.siteInformation;
        return {
          get: () => siteInformation,
          set: (siteInformation: SiteInformationDto) =>
            (this.$data.siteInformation = siteInformation),
        };
      }),
      [vectorLayerProvider as symbol]: computed(() => {
        const vectorLayer = this.$data.vectorLayer;
        return {
          get: () => vectorLayer,
          set: (vectorLayer: VectorLayer<VectorSource<Geometry>>) =>
            (this.$data.vectorLayer = vectorLayer),
        };
      }),
      [polygonProvider as symbol]: computed(() => {
        const polygon = this.$data.polygon;
        return {
          get: () => polygon,
          set: (polygon: Polygon) => (this.$data.polygon = polygon),
        };
      }),
      [climateProvider as symbol]: computed(() => {
        const climate = this.$data.climate;
        return {
          get: () => climate,
          set: (climate: ClimateDto) => (this.$data.climate = climate),
        };
      }),
      [natureProvider as symbol]: computed(() => {
        const nature = this.$data.nature;
        return {
          get: () => nature,
          set: (nature: NatureDto) => (this.$data.nature = nature),
        };
      }),
      [peopleProvider as symbol]: computed(() => {
        const people = this.$data.people;
        return {
          get: () => people,
          set: (people: PeopleDto) => (this.$data.people = people),
        };
      }),
    };
  },
  methods: {
    getBenefitData() {
      this.isLoading = true;
      this.errMsg = null;
      this.benefit = null;
      this.people = null;
      this.climate = null;
      this.nature = null;
      this.siteInformation = null;

      const sessionId =
        (Array.isArray(this.projectId)
          ? JSON.stringify(this.projectId)
          : this.projectId) || "";
      const data = { session_id: sessionId };
      axios
        .get(
          `${this.apiUrl}/geos/feature/data-analyzer?${new URLSearchParams(data).toString()}`,
          {
            timeout: 150000,
          },
        )
        .then((res: AxiosResponse<IProjectDetailConditionAndBenefit>) => {
          const data = res.data.result;
          this.benefit = data.benefit;
          this.siteInformation = data.site_information;
          this.people = data.people;
          this.climate = data.climate;
          this.nature = data.nature;
          this.polygon = new Polygon([data.polygon]).transform(
            "EPSG:4326",
            "EPSG:3857",
          ) as Polygon;
        })
        .catch((e: AxiosError<{ detail: string }>) => {
          this.errMsg = e.response?.data?.detail ?? "Internal Server Error";
        })
        .finally(() => (this.isLoading = false));
    },
  },
  mounted() {
    this.getBenefitData();
  },
});
</script>
<template>
  <ul class="nav nav-tabs nav-fill mt-3 fs-8">
    <li class="nav-item">
      <button
        class="nav-link"
        :class="
          currentNav === 'SITE_INFORMATION'
            ? 'fw-bold active'
            : 'text-neutral-500'
        "
        @click="currentNav = 'SITE_INFORMATION'"
      >
        {{ $t("dataAnalyzer.currentCondition.SI1") }}
      </button>
    </li>
    <li class="nav-item">
      <button
        class="nav-link"
        :class="currentNav === 'NATURE' ? 'fw-bold active' : 'text-neutral-500'"
        @click="currentNav = 'NATURE'"
      >
        {{ $t("dataAnalyzer.currentCondition.N1") }}
      </button>
    </li>
    <li class="nav-item">
      <button
        class="nav-link"
        :class="currentNav === 'PEOPLE' ? 'fw-bold active' : 'text-neutral-500'"
        @click="currentNav = 'PEOPLE'"
      >
        {{ $t("dataAnalyzer.currentCondition.P1") }}
      </button>
    </li>
    <li class="nav-item">
      <button
        class="nav-link"
        :class="
          currentNav === 'CLIMATE' ? 'fw-bold active' : 'text-neutral-500'
        "
        @click="currentNav = 'CLIMATE'"
      >
        {{ $t("dataAnalyzer.currentCondition.C1") }}
      </button>
    </li>
  </ul>

  <!-- ITEM -->
  <section
    class="bg-white p-4 border border-neutral-300 border-top-0 shadow-sm rounded-bottom-3"
  >
    <div class="w-100 mx-auto" style="width: 1040px">
      <div class="all-center" :class="isLoading ? '' : 'd-none'">
        <div class="spinner-border text-green-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
      <div
        :class="!isLoading && errMsg ? '' : 'd-none'"
        class="all-center flex-column fs-1 text-green-primary"
      >
        <NbsIconMapRefresh role="button" @click="getBenefitData" />
        <div class="fs-8 text-green-primary text-center">
          {{ errMsg }}
        </div>
      </div>
      <div :class="!isLoading && !errMsg ? '' : 'd-none'">
        <h5 class="fw-bold text-neutral-900 text-center">
          {{ $t("projectManagement.detail.B1") }}
        </h5>
        <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100 mb-5" />
        <MapCurrentConditionDetailModalSiteInformation
          v-if="currentNav === 'SITE_INFORMATION'"
          :is-modal="false"
          class="mb-4"
        />
        <MapCurrentConditionDetailModalClimate
          v-if="currentNav === 'CLIMATE'"
          :is-modal="false"
          class="mb-4"
        />
        <MapCurrentConditionDetailModalNature
          v-if="currentNav === 'NATURE'"
          :is-modal="false"
          class="mb-4"
        />
        <MapCurrentConditionDetailModalPeople
          v-if="currentNav === 'PEOPLE'"
          :is-modal="false"
          class="mb-4"
        />
        <h5 class="fw-bold text-neutral-900 text-center mt-6">
          {{ $t("projectManagement.detail.B2") }}
        </h5>
        <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100 mb-5" />
        <MapBenefitDetailModalSiteInformation
          v-if="currentNav === 'SITE_INFORMATION'"
          :is-modal="false"
        />
        <MapBenefitDetailModalNature
          v-if="currentNav === 'NATURE'"
          :is-modal="false"
        />
        <MapBenefitDetailModalClimate
          v-if="currentNav === 'CLIMATE'"
          :is-modal="false"
          class="mb-4"
        />
        <MapBenefitDetailModalPeople
          v-if="currentNav === 'PEOPLE'"
          :is-modal="false"
          class="mb-4"
        />
      </div>
    </div>
  </section>
</template>
