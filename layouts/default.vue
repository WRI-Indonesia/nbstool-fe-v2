<template>
  <main>
    <CookiesPopup />
    <VersionModal />
    <LayoutHeader />
    <slot />
    <LayoutFooter />
  </main>
</template>
<script setup>
const { locale } = useI18n();

useHead({
  htmlAttrs: {
    lang: locale,
  },
});
</script>
