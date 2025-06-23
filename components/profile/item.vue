<script lang="ts">
export default defineNuxtComponent({
  props: {
    elem: { type: Object, required: true },
  },
  data() {
    return {
      expanded: false,
    };
  },
});
</script>
<template>
  <div
    class="d-flex flex-column py-3 rounded-2 pointer"
    style="box-shadow: 0px 1px 2px 0px #1018280a"
    data-bs-toggle="collapse"
    :data-bs-target="`#notification-item-${elem.item.id}`"
    @click="expanded = !expanded"
  >
    <div class="d-flex flex-row justify-content-between px-3">
      <div class="d-flex flex-column">
        <p class="fs-8 fw-semibold text-text-light-base-main">
          {{ elem.item.title }}
        </p>
        <p class="ff-inter fs-9 fw-medium text-text-light-base-second">
          {{ elem.item.date }}
        </p>
      </div>

      <div class="d-flex flex-row align-items-center gap-2">
        <div
          v-if="elem.item.status === 'Unread'"
          class="d-flex flex-row px-3 align-items-center gap-1 rounded-pill"
          style="background-color: #fff3f2; height: 35px"
        >
          <p class="fs-9 text-text-light-base-main fw-semibold">Unread</p>
          <Icon
            name="material-symbols:circle"
            class="text-error-300"
            filled
            style="height: 10px; width: 10px"
          />
        </div>
        <Icon
          name="tabler:chevron-down"
          class="text-neutral-800"
          :class="expanded ? 'toggle-chevron-expanded' : 'toggle-chevron'"
          filled
          style="height: 15px; width: 15px"
        />
      </div>
    </div>
    <div :id="`notification-item-${elem.item.id}`" class="collapse">
      <hr />
      <div class="p-3 py-0">
        <p class="fs-9 fw-regular text-text-light-base-second">
          {{ elem.item.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.toggle-chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(0deg);
}
.toggle-chevron-expanded {
  transition: transform 0.5s ease-in-out;
  transform: rotate(180deg);
}
</style>
