<script lang="ts">
import draggable from "vuedraggable";
import BaseLayer from "ol/layer/Base";
import {
  currentLayerProvider,
  idsLoadingProvider,
  layerListProvider,
  legendListProvider,
  mapProvider,
  polygonProvider,
  TCurrentLayerProvider,
  TIdsLoadingProvider,
  TLayerListProvider,
  TLegendListProvider,
  TMapProvider,
  TPolygonProvider,
} from "~/components/map/provider";
import { showModal } from "~/utils/helper";

export default defineNuxtComponent({
  components: { draggable },
  setup() {
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedIdsLoading = inject<TIdsLoadingProvider>(idsLoadingProvider);
    const injectedLegendList = inject<TLegendListProvider>(legendListProvider);
    const injectedCurrentLayer =
      inject<TCurrentLayerProvider>(currentLayerProvider);
    const injectedLayerList = inject<TLayerListProvider>(layerListProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);

    watch(
      () => [injectedMap, injectedLegendList],
      () => {
        if (injectedMap) {
          injectedMap
            ?.get()
            ?.getLayers()
            .getArray()
            .forEach((item: BaseLayer) => {
              const name = item.get("name");
              if (name && name !== "osm" && name !== "satellite") {
                const len = injectedLegendList?.get().length;
                if (!len) return;
                injectedLegendList?.get().forEach((legend, i) => {
                  if (name === legend.name) {
                    item.setZIndex(len - i + 1);
                  }
                });
              }
            });
        }
      },
    );

    return {
      injectedLegendList,
      injectedMap,
      injectedIdsLoading,
      injectedCurrentLayer,
      injectedLayerList,
      injectedPolygon,
    };
  },

  data() {
    return {
      isExpand: true,
      drag: false,
    };
  },
  methods: {
    showModal,
    handleExpand() {
      this.$data.isExpand = !this.$data.isExpand;
    },
    handleVisibility(id: number | undefined) {
      const map = this.injectedMap?.get();
      const layerLegendList = this.injectedLegendList?.get();

      // not found error
      if (!map || !id || !layerLegendList) return;

      const list = layerLegendList.map((layerLegend) => {
        if (layerLegend.id !== id) return layerLegend;

        const currentVisibility = layerLegend.legend.visible;

        const baseLayer: BaseLayer | undefined = map
          .getLayers()
          .getArray()
          .find((layer: BaseLayer) => layer.get("name") === layerLegend.name);

        if (!baseLayer) return layerLegend;

        baseLayer.setVisible(!currentVisibility);

        const layerList = this.injectedLayerList?.get();
        const layer = layerList?.get(layerLegend.groupTitle);
        if (layer && layerList) {
          const legend = layer.items.get(id)?.legend;
          if (legend) {
            legend.visible = !currentVisibility;
            this.injectedLayerList?.set(layerList);
          }
        }

        layerLegend.legend.visible = !currentVisibility;

        return layerLegend;
      });
      this.injectedLegendList?.set(list);
    },
    handleFilter(id: number | undefined) {
      const map = this.injectedMap?.get();
      const layerLegendList = this.injectedLegendList?.get();

      // not found error
      if (!map || !id || !layerLegendList) return;

      const list = layerLegendList.map((layerLegend) => {
        if (layerLegend.id !== id) return layerLegend;

        const filter = layerLegend.legend.filterToPolygon;

        const baseLayer: BaseLayer | undefined = map
          .getLayers()
          .getArray()
          .find((layer: BaseLayer) => layer.get("name") === layerLegend.name);

        if (!baseLayer) return layerLegend;

        baseLayer.setProperties({ filtered: !filter });

        const layerList = this.injectedLayerList?.get();
        const layer = layerList?.get(layerLegend.groupTitle);
        if (layer && layerList) {
          const legend = layer.items.get(id)?.legend;
          const item = layer.items.get(id);
          if (item && legend) {
            legend.filterToPolygon = !filter;
            item.wms?.set("filtered", !filter);
            legend.filterToPolygon = !filter;
            this.injectedLayerList?.set(layerList);
          }
        }

        layerLegend.legend.filterToPolygon = !filter;

        return layerLegend;
      });
      this.injectedLegendList?.set(list);
    },
    handleOpacityChange(id: number | undefined, opacity: number) {
      const map = this.injectedMap?.get();
      const layerLegendList = this.injectedLegendList?.get();
      if (!map || !id || !layerLegendList) return;
      const list = layerLegendList.map((layerLegend) => {
        if (layerLegend.id !== id) return layerLegend;

        const baseLayer: BaseLayer | undefined = map
          .getLayers()
          .getArray()
          .find((layer: BaseLayer) => layer.get("name") === layerLegend.name);

        if (!baseLayer) return layerLegend;

        baseLayer.setOpacity(opacity);
        layerLegend.legend.opacity = opacity;

        const layerList = this.injectedLayerList?.get();
        const layer = layerList?.get(layerLegend.groupTitle);
        if (layer && layerList) {
          const legend = layer.items.get(id)?.legend;
          if (legend) {
            legend.opacity = opacity;
            this.injectedLayerList?.set(layerList);
          }
        }

        return layerLegend;
      });
      this.injectedLegendList?.set(list);
    },
    handleDelete(id: number | undefined) {
      const map = this.injectedMap?.get();
      const layerLegendList = this.injectedLegendList?.get();
      if (!map || !id || !layerLegendList) return;

      layerLegendList.forEach((layerLegend) => {
        if (layerLegend.id === id) {
          const baseLayer: BaseLayer | undefined = map
            .getLayers()
            .getArray()
            .find((layer: BaseLayer) => layer.get("name") === layerLegend.name);

          if (!baseLayer) return layerLegend;
          map.removeLayer(baseLayer);

          const layerList = this.injectedLayerList?.get();
          const layer = layerList?.get(layerLegend.groupTitle);
          if (layer && layerList) {
            const item = layer.items.get(id);
            const legend = layer.items.get(id)?.legend;
            if (item && legend) {
              item.isChecked = false;
              item.wms?.set("filtered", false);
              legend.filterToPolygon = false;
              this.injectedLayerList?.set(layerList);
            }
          }
        }
      });

      this.injectedLegendList?.set(layerLegendList.filter((x) => x.id !== id));
    },
    handleListChange(change: {
      moved: { newIndex: number; oldIndex: number };
    }): void {
      const temp = [...(this.injectedLegendList?.get() || [])];

      if (!change?.moved || !temp) return;

      const i = temp.splice(change.moved.oldIndex, 1);

      temp.splice(change.moved.newIndex, 0, i[0]);

      this.injectedLegendList?.set(temp);
    },
  },
  computed: {
    legendListModel() {
      return this.injectedLegendList?.get() ?? [];
    },
    dragOptions() {
      return {
        animation: 200,
        group: "description",
        disabled: false,
        ghostClass: "ghost",
      };
    },
    isLoading() {
      return (this.injectedIdsLoading?.get() ?? []).length;
    },
    isVectorLayerExist() {
      const polygon = this.injectedPolygon?.get();

      if (!polygon) return false;
      return true;
    },
  },
});
</script>

<template>
  <section id="legend-container" class="rounded-3">
    <div class="d-flex justify-content-end">
      <button
        id="legendCollapseButton"
        class="btn-neutral-600 rounded-top-3 border-0"
        style="width: 50px"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#legendCollapse"
        aria-expanded="false"
        aria-controls="legendCollapse"
        @click="() => handleExpand()"
      >
        <Icon
          name="mdi:chevron-down"
          class="fs-5"
          :class="isExpand ? 'chevron' : 'rotate-chevron'"
        />
      </button>
    </div>
    <div
      class="d-flex justify-content-between align-items-center bg-green-darker py-2 px-3"
      :class="isExpand ? 'transition-title-open' : 'transition-title-hide'"
    >
      <h6 class="text-white">{{ $t("interactiveMap.L1") }}</h6>
      <button
        class="btn btn-sm btn-green-primary rounded-pill fs-9"
        @click="showModal('exportMapModal')"
      >
        <span
          v-if="isLoading"
          class="spinner-border text-white spinner-border-sm"
          role="status"
          style="margin-top: 2px"
        >
        </span>
        <span v-else class="text-center">{{ $t("interactiveMap.E1") }}</span>
      </button>
    </div>
    <div id="legendCollapse" class="collapse show">
      <div id="legend-content" class="bg-white rounded-bottom-3">
        <div class="overflow-y-auto legend-max-height">
          <div :class="isLoading ? 'p-3 all-center' : 'd-none'">
            <div class="spinner-border text-green-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
          <div
            :class="
              legendListModel.length === 0 && !isLoading
                ? 'p-3 text-center'
                : 'd-none'
            "
          >
            <p class="fs-9 fw-light">{{ $t("interactiveMap.L2") }}</p>
            <p class="fs-8 fw-semibold">
              <NbsIconMapToggle filled class="fs-5" />&nbsp;
              {{ $t("interactiveMap.L3") }}
            </p>
          </div>
          <div :class="!isLoading && legendListModel.length ? '' : 'd-none'">
            <draggable
              v-model="legendListModel"
              v-bind="dragOptions"
              item-key="name"
              :options="{ delay: 200, animation: 300 }"
              :component-data="{
                tag: 'ul',
                type: 'transition-group',
                name: !drag ? 'flip-list' : null,
              }"
              handle=".drag-handle"
              @start="drag = true"
              @end="drag = false"
              @change="handleListChange"
            >
              <template #item="{ element }">
                <MapLegendItem
                  :layer="element"
                  :handle-delete="handleDelete"
                  :handle-visibility="handleVisibility"
                  :handle-opacity-change="handleOpacityChange"
                  :handle-filter="handleFilter"
                  :is-vector-layer-exist="isVectorLayerExist"
                />
              </template>
            </draggable>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(0deg);
}
.rotate-chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(180deg);
}
.transition-title-open {
  border-top-left-radius: 0.5rem;
  transition: border-radius 0.5s ease-in-out;
}
.transition-title-hide {
  border-radius: 0.5rem 0 0.5rem 0.5rem;
  transition: border-radius 0.5s ease-in-out;
}
.gradient-bar {
  height: 4px;
}

.legend-max-height {
  max-height: 380px;

  @media screen and (max-height: 768px) {
    max-height: 330px;
  }

  @media screen and (max-height: 576px) {
    max-height: 40vh;
  }
}
</style>
