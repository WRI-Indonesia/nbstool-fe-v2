<script lang="ts">
export default defineNuxtComponent({
  setup() {
    useHead({
      title:
        "NbS Tool: Creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
    });
    useServerSeoMeta({
      description:
        "NbS Tool Interactive Map, Data Analyzer, and Project Dashboard supports frontline organizations in creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
      googleSiteVerification: "iEJ-AARGbz-QE9FTpfIpycaZxnrZY7RSrCxd29c4jnI",
      ogTitle:
        "NbS Tool: Creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
      ogDescription:
        "NbS Tool Interactive Map, Data Analyzer, and Project Dashboard supports frontline organizations in creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
      ogImage: "https://nbstool.scenecoalition.org/scene-coalition-logo.png",
      ogUrl: "https://nbstool.scenecoalition.org",
      twitterTitle:
        "NbS Tool: Creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
      twitterDescription:
        "NbS Tool Interactive Map, Data Analyzer, and Project Dashboard supports frontline organizations in creating high-quality, triple-benefit Nature-based Solutions (NbS) projects and documentation",
      twitterImage:
        "https://nbstool.scenecoalition.org/scene-coalition-logo.png",
      twitterCard: "summary",
    });
  },
});
</script>

<template>
  <main>
    <HomeLanding />
    <HomeOverview />
    <HomeTestimony />
    <HomeCoalition />
  </main>
</template>
