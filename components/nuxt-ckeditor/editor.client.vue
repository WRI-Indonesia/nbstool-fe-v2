<script setup>
defineProps({
  value: {
    type: String,
    required: true,
  },
});
const emit = defineEmits(["input"]);
const emitInput = (event) => {
  emit("input", event);
};
const { $ckeditor } = useNuxtApp();
const editor = $ckeditor.customEditor;

const ckeditorRef = ref(null);
</script>

<template>
  <ckeditor
    ref="ckeditorRef"
    :editor="editor"
    :model-value="value"
    @input="emitInput"
  />
</template>
