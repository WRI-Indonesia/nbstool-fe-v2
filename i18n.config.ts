export default defineI18nConfig(async () => {
  const en = await $fetch("/api/cms/en").catch(() => {});
  const id = await $fetch("/api/cms/id").catch(() => {});
  const th = await $fetch("/api/cms/th").catch(() => {});
  const km = await $fetch("/api/cms/km").catch(() => {});
  const tl = await $fetch("/api/cms/tl").catch(() => {});
  const vi = await $fetch("/api/cms/vi").catch(() => {});

  return {
    messages: {
      en: en?.result ?? {},
      id: id?.result ?? {},
      th: th?.result ?? {},
      km: km?.result ?? {},
      tl: tl?.result ?? {},
      vi: vi?.result ?? {},
    },
  };
});
