<script lang="ts">
import { Field } from "vee-validate";

export default defineNuxtComponent({
  components: {
    Field,
  },
  props: {
    config: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      isExpand1: false,
      isExpand2: false,
      isExpand3: false,
    };
  },
});
</script>

<template>
  <section>
    <div class="d-flex flex-column gap-2">
      <div>
        <div
          class="w-100 d-flex flex-row justify-content-between align-items-center pointer darken-hover-light bg-neutral-100 rounded-3 p-2"
          type="button"
          data-bs-toggle="collapse"
          :data-bs-target="`.${config.id}-0`"
          aria-expanded="false"
          :aria-controls="`${config.id}-0`"
          @click="
            () => {
              isExpand1 = !isExpand1;
            }
          "
        >
          <p class="text-neutral-700 fw-regular lh-145 fs-8">
            Source: Burning of woody biomass
          </p>
          <Icon
            name="mdi:chevron-down"
            class="fs-5"
            size="26px"
            :class="!isExpand1 ? 'chevron' : 'rotate-chevron'"
          />
        </div>

        <hr class="border-neutral-400 border-1 horizontal-rule my-2" />

        <div class="collapse" :class="`${config.id}-0`">
          <div class="d-flex flex-column gap-4 ml-4">
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[0].co2`,
                gas_name: 'CO2',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[0].ch4`,
                gas_name: 'CH4',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[0].n2o`,
                gas_name: 'N2O',
              }"
            />
            <ProjectManagementFormIterable
              v-slot="{ index }"
              :config="{
                ...config,
                id: `${config.id}[0].other-gas`,
              }"
            >
              <ProjectManagementFormGasForm
                :config="{
                  id: `${config.id}[0].other-gas[${index}]`,
                }"
              />
            </ProjectManagementFormIterable>
          </div>
        </div>
      </div>

      <div>
        <div
          class="w-100 d-flex flex-row justify-content-between align-items-center pointer darken-hover-light bg-neutral-100 rounded-3 p-2"
          type="button"
          data-bs-toggle="collapse"
          :data-bs-target="`.${config.id}-1`"
          aria-expanded="false"
          :aria-controls="`${config.id}-1`"
          @click="
            () => {
              isExpand2 = !isExpand2;
            }
          "
        >
          <p class="text-neutral-700 fw-regular lh-145 fs-8">
            Source: Combustion
          </p>
          <Icon
            name="mdi:chevron-down"
            class="fs-5"
            size="26px"
            :class="!isExpand2 ? 'chevron' : 'rotate-chevron'"
          />
        </div>

        <hr class="border-neutral-400 border-1 horizontal-rule my-2" />

        <div class="collapse" :class="`${config.id}-1`">
          <div class="d-flex flex-column gap-4 ml-4">
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[1].co2`,
                gas_name: 'CO2',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[1].ch4`,
                gas_name: 'CH4',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[1].n2o`,
                gas_name: 'N2O',
              }"
            />
            <ProjectManagementFormIterable
              v-slot="{ index }"
              :config="{
                ...config,
                id: `${config.id}[1].other-gas`,
              }"
            >
              <ProjectManagementFormGasForm
                :config="{
                  id: `${config.id}[1].other-gas[${index}]`,
                }"
              />
            </ProjectManagementFormIterable>
          </div>
        </div>
      </div>

      <div>
        <div
          class="w-100 d-flex flex-row justify-content-between align-items-center pointer darken-hover-light bg-neutral-100 rounded-3 p-2"
          type="button"
          data-bs-toggle="collapse"
          :data-bs-target="`.${config.id}-2`"
          aria-expanded="false"
          :aria-controls="`${config.id}-2`"
          @click="
            () => {
              isExpand3 = !isExpand3;
            }
          "
        >
          <p class="text-neutral-700 fw-regular lh-145 fs-8">
            Source: Use of Fertilizer
          </p>
          <Icon
            name="mdi:chevron-down"
            class="fs-5"
            size="26px"
            :class="!isExpand3 ? 'chevron' : 'rotate-chevron'"
          />
        </div>

        <hr class="border-neutral-400 border-1 horizontal-rule my-2" />

        <div class="collapse" :class="`${config.id}-2`">
          <div class="d-flex flex-column gap-4 ml-4">
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[2].co2`,
                gas_name: 'CO2',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[2].ch4`,
                gas_name: 'CH4',
              }"
            />
            <ProjectManagementFormGasForm
              :config="{
                id: `${config.id}[2].n2o`,
                gas_name: 'N2O',
              }"
            />
            <ProjectManagementFormIterable
              v-slot="{ index }"
              :config="{
                ...config,
                id: `${config.id}[2].other-gas`,
              }"
            >
              <ProjectManagementFormGasForm
                :config="{
                  id: `${config.id}[2].other-gas[${index}]`,
                }"
              />
            </ProjectManagementFormIterable>
          </div>
        </div>
      </div>
    </div>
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

.not-allowed {
  cursor: not-allowed;
}

.prop-item {
  border: 1px dashed #a1a5b7;
}
</style>
