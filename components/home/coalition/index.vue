<script lang="ts">
import type { CoalitionMemberDto } from "@/models/cms/home.dto";

export default defineNuxtComponent({
  computed: {
    coalitionMembers() {
      const array: CoalitionMemberDto[] = [];
      for (const data of Object.values(
        toRaw(this.$tm("home.coalitionMembers")),
      )) {
        array.push(data as CoalitionMemberDto);
      }
      return array;
    },
  },
});
</script>

<template>
  <section class="h-sm-section bg-green-lighter text-center">
    <div class="container-default">
      <h1>{{ $t("home.coalitionTitle") }}</h1>
      <p class="text-green-primary fw-light mb-4">
        {{ $t("home.coalitionDesc") }}
      </p>
      <hr
        class="w-100 max-w-3xs border border-2 border-green-darker opacity-100 mx-auto mb-4"
      />
      <div class="row gx-md-4 gx-3 gy-4 mb-5">
        <div
          v-for="member in coalitionMembers"
          :key="member.id"
          class="col-6 col-sm-3 all-center"
        >
          <NuxtImg
            :src="member.imgUrl"
            :alt="member.imgAlt"
            loading="lazy"
            class="w-75"
            format="webp"
          />
        </div>
      </div>
      <div class="all-center gap-2 mb-3">
        <div class="fs-6">{{ $t("home.supportFrom") }}</div>
        <NuxtImg
          src="https://scenecoalition.org/assets/about/supportedby/google.png"
          alt="google"
          width="250"
          loading="lazy"
        />
      </div>
      <div class="all-center gap-2">
        <div class="fs-6">{{ $t("home.strategicAdvisor") }}</div>
        <NuxtImg
          src="https://scenecoalition.org/assets/about/strategic_advisor/bcg.png"
          alt="bcg"
          width="150"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>
