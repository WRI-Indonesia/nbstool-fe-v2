<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import type { PeopleDto, PeopleResDto } from "./index";
import {
  peopleProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedPeople,
      auth,
    };
  },
  data() {
    return {
      data: null as PeopleDto | null,
    };
  },
  methods: {
    getData() {
      const data = {
        section_type: "people",
        session_id: this.auth?.sessionId || "",
      };
      return axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<PeopleResDto>) => {
          const peopleData = res.data.result.people;
          this.injectedPeople?.set(peopleData);
          this.$data.data = peopleData;

          // this.$data.genderProportionChart = initGenderProportion({
          //   man: peopleData.demography.pria_pct,
          //   woman: peopleData.demography.wanita_pct,
          //   title: this.$t("dataAnalyzer.currentCondition.P3"),
          // });
          // this.$data.ageGroupChart = initAgeGroupChart({
          //   age10to30: peopleData.demography.u_10_30,
          //   age31to50: peopleData.demography.u_31_50,
          //   ageUpper50: peopleData.demography.u_a50,
          // });
          // this.$data.waterChart = initWaterChart({
          //   groundWater: peopleData.water.ground_water ?? 0,
          //   other: peopleData.water.other ?? 0,
          //   surfaceWater: peopleData.water.surface_water ?? 0,
          //   description: [
          //     this.$t("dataAnalyzer.currentCondition.P19"),
          //     this.$t("dataAnalyzer.currentCondition.P20"),
          //     this.$t("dataAnalyzer.currentCondition.P21"),
          //   ],
          // });
        });
    },
  },
  computed: {
    ageGroup() {
      return {
        10_30: (this.$data.data?.demography.u_10_30 ?? 0).toLocaleString("en"),
        31_50: (this.$data.data?.demography.u_31_50 ?? 0).toLocaleString("en"),
        u50: (this.$data.data?.demography.u_a50 ?? 0).toLocaleString("en"),
      };
    },
    unemployment() {
      return {
        total: (this.$data.data?.employment.pengangguran ?? 0).toLocaleString(
          "en",
        ),
        pct:
          (this.$data.data?.employment.pengangguran_pct ?? 0).toFixed(2) + " %",
      };
    },
    locationCountry() {
      return this.$data.data?.country_specific?.location?.country;
    },
  },
});
</script>

<template>
  <ApiHandler :api-callback="getData">
    <div v-if="locationCountry === 'Indonesia'">
      <MapDataAnalyzer3CurrentConditionPeopleCountryIndonesia />
    </div>
    <div v-else-if="locationCountry === 'Vietnam'">
      <MapDataAnalyzer3CurrentConditionPeopleCountryVietnam />
    </div>
    <div v-else-if="locationCountry === 'Malaysia'">
      <MapDataAnalyzer3CurrentConditionPeopleCountryMalaysia />
    </div>
    <div v-else-if="locationCountry === 'Philippines'">
      <MapDataAnalyzer3CurrentConditionPeopleCountryPhilippines />
    </div>
    <div v-else-if="locationCountry === 'Thailand'">
      <MapDataAnalyzer3CurrentConditionPeopleCountryThailand />
    </div>
    <div v-else>
      <MapDataAnalyzer3CurrentConditionPeopleNotFound />
    </div>
  </ApiHandler>
</template>
