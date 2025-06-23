<script lang="ts" setup>
import { toRefs } from "vue";
import { useField } from "vee-validate";

const props = defineProps({
  //   modelValue: {
  //     type: null,
  //   },
  name: {
    default: null,
    type: String,
  },
  value: {
    default: null,
    type: String,
  },
});

// we are using toRefs to create reactive references to `name` and `value` props
// this is important because vee-validte needs to know if any of these props change
// https://vee-validate.logaretm.com/v4/guide/composition-api/caveats
const { name } = toRefs(props);
const { checked, handleChange } = useField(name, undefined, {
  type: "checkbox",
  checkedValue: props.value,
});
</script>

<template>
  <div>
    <button
      class="border border-1 border-green-primary rounded-3 d-flex flex-row gap-2 p-2 px-3 align-items-center darken-hover"
      :class="checked ? 'bg-green-lighter' : 'bg-white'"
      type="button"
      @click="handleChange(value)"
    >
      <!-- {{ checked ? value : "🙅‍♂️" }} {{ checked ? "checked" : "unchecked" }} -->
      <p class="text-green-primary fs-9 fw-medium">{{ value }}</p>
      <Icon
        v-if="checked"
        class="text-green-primary"
        name="mdi:check-circle-outline"
        size="20px"
      />
    </button>
  </div>
</template>

<style scoped>
button {
}
</style>
