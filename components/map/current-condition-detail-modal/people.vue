<script lang="ts">
import {
  peopleProvider,
  siteInformationProvider,
  TSiteInformationProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import type {
  PeopleDto,
  PeopleGeneralDto,
} from "~/components/map/data-analyzer/3-current-condition/people";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    return {
      injectedPeople,
      injectedSiteInformation,
    };
  },
});
</script>

<template>
  <div
    v-if="
      injectedPeople?.get()?.country_specific.location.country === 'Indonesia'
    "
  >
    <MapCurrentConditionDetailModalCountryIndonesia />
  </div>
  <div
    v-else-if="
      injectedPeople?.get()?.country_specific.location.country === 'Vietnam'
    "
  >
    <MapCurrentConditionDetailModalCountryVietnam />
  </div>
  <div
    v-else-if="
      injectedPeople?.get()?.country_specific.location.country === 'Malaysia'
    "
  >
    <MapCurrentConditionDetailModalCountryMalaysia />
  </div>
  <div
    v-else-if="
      injectedPeople?.get()?.country_specific.location.country === 'Philippines'
    "
  >
    <MapCurrentConditionDetailModalCountryPhilippines />
  </div>
  <div
    v-else-if="
      injectedPeople?.get()?.country_specific.location.country === 'Thailand'
    "
  >
    <MapCurrentConditionDetailModalCountryThailand />
  </div>
  <div v-else>
    <MapCurrentConditionDetailModalPeopleGeneral />
  </div>
</template>
