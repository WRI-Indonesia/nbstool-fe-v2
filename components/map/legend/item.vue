<script lang="ts">
import Popper from "vue3-popper";
import { PropType } from "vue";
import { LayerLegendDto } from "~/components/map/sidebar/layer";
import { LayerItemDto as TranslateLayerItemDo } from "~/models/cms/interactive-map/layer.dto";

export default {
  components: { Popper },
  props: {
    layer: {
      type: Object as PropType<LayerLegendDto>,
      default: undefined,
    },
    handleVisibility: {
      type: Function as PropType<(id: number | undefined) => void>,
      default: () => null,
    },
    handleDelete: {
      type: Function as PropType<(id: number | undefined) => void>,
      default: () => null,
    },
    handleOpacityChange: {
      type: Function as PropType<
        (id: number | undefined, opacity: number) => void
      >,
      default: () => null,
    },
    handleFilter: {
      type: Function as PropType<(id: number | undefined) => void>,
      default: () => null,
    },
    isVectorLayerExist: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    colors() {
      return colorsToStyle(this.layer?.legend.colors || []);
    },
    colorsVertical() {
      return colorsToStyleVertical(this.layer?.legend.colors || []);
    },
    // translatedLayer() {
    //   const layerItems = toRaw(
    //     this.$tm("layer.layerItems"),
    //   ) as TranslateLayerItemDo[];
    //   const result = new Map<number, TranslateLayerItemDo>();
    //   layerItems.forEach((x) => {
    //     result.set(x.id, x);
    //   });
    //   return result;
    // },
  },
};
</script>

<template>
  <div v-if="layer" class="p-3 border-bottom">
    <div class="d-flex align-items-center justify-content-between mb-2">
      <div class="d-flex gap-2 align-items-center">
        <Icon
          name="material-symbols:drag-indicator"
          class="cursor-move drag-handle fs-7"
        />
        <div class="fs-8 clamp flex-1">
          <!-- {{
            translatedLayer.get(layer.id)?.name === ""
              ? "-"
              : translatedLayer.get(layer.id)?.name
          }} -->
          {{ `${layer.name} ${layer.parent_name}` }}
        </div>
      </div>
      <div class="d-flex align-items-center gap-2">
        <div>
          <NbsIconLegendGlobe
            v-if="!layer.legend?.filterToPolygon"
            title="Draw on Polygon"
            class="fs-8 pointer text-secondary"
            :class="isVectorLayerExist ? '' : 'opacity-50'"
            @click="
              () => {
                if (!isVectorLayerExist) return;
                handleFilter(layer?.id);
              }
            "
          />
          <NbsIconLegendPolygon
            v-else
            title="Draw on Polygon"
            class="fs-8 pointer text-white"
            :class="isVectorLayerExist ? '' : 'opacity-50'"
            @click="
              () => {
                if (!isVectorLayerExist) return;
                handleFilter(layer?.id);
              }
            "
          />
        </div>
        <Popper placement="left-start" class="border-0 m-0 all-center">
          <Icon
            name="material-symbols:opacity"
            class="text-secondary pointer fs-8"
            title="opacity"
          />
          <template #content>
            <div class="bg-white rounded-3 p-3 border border-1">
              <input
                tabindex="-1"
                type="range"
                :min="0"
                :max="100"
                :step="1"
                aria-label="slider-range"
                :style="{ width: '100%' }"
                @input="
                  (event) =>
                    handleOpacityChange(
                      layer?.id,
                      Number((event.target as HTMLInputElement).value) / 100,
                    )
                "
              />
            </div>
          </template>
        </Popper>
        <Icon
          title="visibility"
          class="text-secondary pointer fs-8"
          :name="
            layer?.legend.visible
              ? 'material-symbols:visibility'
              : 'material-symbols:visibility-off'
          "
          @click="() => handleVisibility(layer?.legend.id)"
        />
        <Popper placement="left-start" class="border-0 m-0 all-center">
          <Icon
            title="info"
            name="material-symbols:info"
            class="text-secondary pointer fs-8"
            style="margin-bottom: 2px"
          />
          <template #content>
            <div
              class="bg-white border border-black rounded-3 border-1 p-3 popover-content overflow-y-scroll"
              style="max-height: 50vh"
            >
              <div class="d-flex flex-row align-items-center text-black gap-1">
                <NbsIconMapInfo
                  class="text-secondary"
                  style="margin-top: 2px"
                />
                <h6>Detail Information</h6>
              </div>
              <hr style="opacity: 1" class="border-1 border-black" />
              <div class="d-flex flex-column">
                <p class="text-neutral-600 fs-8 fw-bolder">
                  <!-- {{ translatedLayer.get(layer.id)?.name }} -->
                  {{ layer.name }}
                </p>
                <p
                  class="text-neutral-600 fs-9 mb-2"
                  style="text-align: justify"
                >
                  <!-- {{ translatedLayer.get(layer.id)?.description ?? "-" }} -->
                  {{ layer.description }}
                </p>

                <b class="text-neutral-600 fs-9" style="text-align: justify">
                  Date of Content
                </b>
                <p
                  class="text-neutral-600 fs-9 mb-2"
                  style="text-align: justify"
                >
                  {{
                    layer.content_date === "" || !layer.content_date
                      ? "-"
                      : layer.content_date
                  }}
                </p>
                <b class="text-neutral-600 fs-9" style="text-align: justify">
                  Spatial Resolution
                </b>
                <p
                  class="text-neutral-600 fs-9 mb-2"
                  style="text-align: justify"
                >
                  {{
                    layer.spatial_resolution === "" || !layer.spatial_resolution
                      ? "-"
                      : layer.spatial_resolution
                  }}
                </p>
                <b class="text-neutral-600 fs-9"> Source </b>
                <p
                  class="text-neutral-600 fs-9 mb-2"
                  style="text-align: justify"
                >
                  <!-- {{
                    translatedLayer.get(layer.id)?.source === ""
                      ? "-"
                      : translatedLayer.get(layer.id)?.source
                  }} -->
                  {{ layer.source }}
                </p>

                <b class="text-neutral-600 fs-9" style="text-align: justify">
                  Citation
                </b>
                <p class="text-neutral-600 fs-10" style="text-align: justify">
                  <!-- {{
                    translatedLayer.get(layer.id)?.citation === ""
                      ? "-"
                      : translatedLayer.get(layer.id)?.citation
                  }} -->
                  {{ layer.citation }}
                </p>
              </div>
            </div>
          </template>
        </Popper>
        <Icon
          title="delete"
          name="material-symbols:close"
          class="text-secondary pointer fs-8"
          @click="() => handleDelete(layer?.id)"
        />
      </div>
    </div>
    <!-- NOT GRADIENT -->
    <div v-if="!layer?.legend.isGradient" class="d-flex flex-column gap-1 px-1">
      <div
        v-for="item in layer?.legend.items"
        :key="item.name"
        class="d-flex gap-2 align-items-center"
      >
        <div
          class="rounded-circle"
          :style="{
            backgroundColor: item.color,
            width: '11px',
            height: '11px',
          }"
        ></div>
        <div class="fs-9 flex-1">{{ item.name }}</div>
      </div>
    </div>
    <!-- GRADIENT -->
    <div v-else class="d-flex flex-row gap-2 px-1">
      <div class="gradient-bar d-flex" :style="colorsVertical" />
      <div class="d-flex flex-column justify-content-between">
        <span
          v-for="item in layer?.legend.items"
          :key="'gradient' + layer?.legend.title + item"
          class="fs-9"
          :class="item.name ? '' : 'invisible'"
        >
          {{ item.name ? item.name : "|" }}
        </span>
      </div>
    </div>
    <!-- <div v-else class="d-flex flex-column gap-1 px-1">
      <div class="gradient-bar d-flex flex-grow-1" :style="colors" />
      <div class="d-flex flex-row flex-grow-1 justify-content-between mt-2">
        <span
          v-for="item in layer?.legend.items"
          :key="'gradient' + layer?.legend.title + item"
          class="fs-9"
        >
          {{ item.name }}
        </span>
      </div>
    </div> -->
  </div>
</template>

<style scoped lang="scss">
.cursor-move:hover {
  cursor: move;
}

.legend-control-icon {
  padding: 2px;
  border-radius: 100px;
}

.gradient-bar {
  width: 15px;
}

.ghost {
  filter: brightness(80%);
  background-color: rgba(0, 0, 0, 0.1);
}

.clamp {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.inline-block {
  display: flex !important;
  justify-content: flex-start !important;
}

input[type="range"]:focus {
  outline: none;
}
</style>
~/models/cms/interactive-map/layer.dto
