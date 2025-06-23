<script lang="ts">
import { FieldArray } from "vee-validate";
export default defineNuxtComponent({
  components: {
    FieldArray,
  },
  props: {
    config: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      itemArray: !isNaN(this.$props.config.starting)
        ? this.$props.config.starting
        : (1 as number),
    };
  },
});
</script>

<template>
  <section>
    <FieldArray v-slot="{ fields, push, remove }" :name="config.id">
      <div
        v-for="(item, index) in fields ?? [{}]"
        :key="item.key"
        class="d-flex flex-column position-relative"
        :class="config.itemWrapperClass ? config.itemWrapperClass : ''"
      >
        <div :class="config.slotWrapperClass ? config.slotWrapperClass : ''">
          <slot :index="index"> </slot>
        </div>
        <div
          class="d-flex flex-row align-items-center justify-content-end gap-2 mt-2"
        >
          <button
            v-if="index === fields?.length - 1"
            class="btn btn-green-primary rounded-pill fs-8 px-4"
            type="button"
            @click="
              () => {
                push({});
              }
            "
          >
            {{ config.addButtonText }}
          </button>
          <div
            v-if="fields?.length > 1"
            class="btn rounded-3 btn-error-400 p-1 px-2 pointer darken-hover-light"
            type="button"
            @click="remove(index)"
          >
            <Icon class="text-white" name="mdi:trash-can" size="18px" />
          </div>
        </div>
      </div>

      <div
        class="d-flex flex-row align-items-center justify-content-end gap-2 mt-2"
      >
        <button
          v-if="fields?.length === 0"
          class="btn btn-green-primary rounded-2 fs-8 px-4"
          type="button"
          @click="
            () => {
              push({});
            }
          "
        >
          {{ config.addButtonText }}
        </button>
      </div>
    </FieldArray>

    <!-- <div
      v-for="index in itemArray"
      :key="`${config.id}-${index}`"
      class="d-flex flex-column position-relative"
      :class="config.itemWrapperClass ? config.itemWrapperClass : ''"
    >
      <div :class="config.slotWrapperClass ? config.slotWrapperClass : ''">
        <slot :index="index"> </slot>
      </div>
      <div
        class="d-flex flex-row align-items-center justify-content-end gap-2 mt-2"
      >
        <button
          v-if="index === itemArray"
          class="btn btn-green-primary rounded-pill fs-8 px-4"
          type="button"
          @click="
            () => {
              itemArray = itemArray + 1;
            }
          "
        >
          {{ config.addButtonText }}
        </button>
        <div
          v-if="
            itemArray >
            ($props.config.starting || $props.config.starting === 0
              ? $props.config.starting
              : 1)
          "
          class="btn rounded-3 btn-error-400 p-1 px-2 pointer darken-hover-light"
          @click="itemArray = itemArray - 1"
        >
          <Icon class="text-white" name="mdi:trash-can" size="18px" />
        </div>
      </div>
    </div> -->

    <!-- <div
      class="d-flex flex-row align-items-center justify-content-end gap-2 mt-2"
    >
      <button
        v-if="itemArray === 0"
        class="btn btn-green-primary rounded-2 fs-8 px-4"
        type="button"
        @click="
          () => {
            itemArray = itemArray + 1;
          }
        "
      >
        {{ config.addButtonText }}
      </button>
    </div> -->
  </section>
</template>

<style scoped lang="scss">
input {
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

::placeholder {
  color: var(--neutral-500, #a0abc0);
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.prop-item {
  border: 1px dashed #a1a5b7;
}
</style>
