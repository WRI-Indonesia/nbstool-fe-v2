<script lang="ts">
import Popper from "vue3-popper";
import { Field, ErrorMessage, useFieldValue } from "vee-validate";

import { COUNTRY_PHONE } from "~/utils/country-state";

export default defineNuxtComponent({
  props: {
    phoneFieldId: {
      type: String,
      required: true,
    },
    extensionId: {
      type: String,
      required: true,
    },
    // phoneFieldName: {
    //   type: String,
    //   required: true,
    // },
  },
  data() {
    const temp = useFieldValue(`${this.$props.extensionId}`);

    return {
      selected: temp.value
        ? COUNTRY_PHONE.findIndex((item) => item.value === String(temp.value))
        : (-1 as number),
      val: temp.value ?? (null as string | null),
    };
  },
  components: {
    Popper,
    Field,
    ErrorMessage,
  },
  computed: {
    countryPhoneList() {
      return COUNTRY_PHONE.map((item, idx) => ({
        ...item,
        index: idx,
      }));
    },
  },
});
</script>

<template>
  <div class="col-12">
    <label class="text-neutral-700 fs-9 lh-145 mb-1"> Phone Number </label>
    <div class="d-flex flex-row p-0">
      <div class="mr-2">
        <div class="col d-flex flex-column">
          <Popper placement="bottom-start">
            <button type="button" class="form-select">
              <p v-if="selected === -1" class="text-nowrap">
                - Select Extension
              </p>
              <img
                v-else
                :src="`https://flagcdn.com/20x15/${countryPhoneList[
                  selected
                ].code.toLowerCase()}.png`"
              />
            </button>
            <template #content="{ close }">
              <div class="bg-white rounded border border-2 extension-select">
                <ul class="list-group">
                  <li
                    v-for="item in countryPhoneList"
                    :key="`country-phone-${item.name}`"
                    class="list-group-item blue-hover pointer"
                    @click="
                      () => {
                        selected = item.index;
                        val = item.value;
                        close();
                      }
                    "
                  >
                    <div>
                      <img
                        :src="`https://flagcdn.com/16x12/${item.code.toLowerCase()}.webp`"
                        class="mr-1"
                      />
                      {{ `${item.name} (+${item.value})` }}
                    </div>
                  </li>
                </ul>
              </div>
            </template>
          </Popper>
          <Field
            :id="extensionId"
            v-model="val"
            :name="extensionId"
            class="form-control visually-hidden"
          />
          <!-- <ErrorMessage :name="extensionId" class="text-danger fs-9" /> -->
        </div>
      </div>
      <div class="w-100 d-flex flex-column">
        <Field
          :id="phoneFieldId"
          :name="phoneFieldId"
          required
          type="tel"
          class="form-control"
          placeholder="(62) - 123 456 789"
        />
        <!-- <ErrorMessage :name="phoneFieldId" class="text-danger fs-9" /> -->
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.extension-select {
  max-width: 500px;
  max-height: 300px;
  overflow-y: scroll;
}

.blue-hover:hover {
  color: white;
  background-color: blue;
}
</style>
