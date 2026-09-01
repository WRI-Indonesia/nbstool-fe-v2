<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import type {
  GetAllLayerResDto,
  LayerDto,
  LayerItemChildResDto,
  LayerItemDto,
  LayerTitle,
} from "~/components/map/sidebar/layer";
import {
  TIsShowDataAnalyzerProvider,
  currentLayerProvider,
  isShowDataAnalyzerProvider,
  isShowLayerListProvider,
  layerListProvider,
  type TCurrentLayerProvider,
  type TIsShowLayerListProvider,
  type TLayerListProvider,
} from "~/components/map/provider";
import { LayerGroupDto } from "~/models/cms/interactive-map/layer.dto";

export default defineNuxtComponent({
  setup() {
    const injectedLayerList = inject<TLayerListProvider>(layerListProvider);
    const injectedCurrentLayer =
      inject<TCurrentLayerProvider>(currentLayerProvider);
    const injectedIsShowCurrentLayer = inject<TIsShowLayerListProvider>(
      isShowLayerListProvider,
    );
    const injectedIsShowDataAnalyzer = inject<TIsShowDataAnalyzerProvider>(
      isShowDataAnalyzerProvider,
    );
    const config = useRuntimeConfig();

    return {
      injectedLayerList,
      injectedCurrentLayer,
      injectedIsShowCurrentLayer,
      injectedIsShowDataAnalyzer,
      apiUrl: config.public.apiUrl,
    };
  },
  data() {
    return {
      isLoading: false,
      isError: false,
    };
  },
  methods: {
    handleButtonColor(value: LayerDto) {
      if (
        this.injectedCurrentLayer?.get() === value &&
        this.injectedIsShowCurrentLayer?.get()
      ) {
        return "btn-green-darker";
      }
      return "btn-green-primary";
    },
    toggleCurrentLayer(layer: LayerDto) {
      if (
        this.injectedCurrentLayer?.get() === layer &&
        this.injectedIsShowCurrentLayer?.get()
      ) {
        // close current layer
        this.injectedIsShowCurrentLayer?.set(false);
        setTimeout(() => {
          this.injectedCurrentLayer?.set(null);
        }, 200);
      } else if (
        this.injectedCurrentLayer?.get() &&
        this.injectedIsShowCurrentLayer?.get()
      ) {
        // change layer
        this.injectedIsShowCurrentLayer?.set(false);
        setTimeout(() => {
          this.injectedCurrentLayer?.set(layer);
          this.injectedIsShowCurrentLayer?.set(true);
        }, 200);
      } else {
        // open layer

        this.injectedIsShowDataAnalyzer?.set(false);
        this.injectedCurrentLayer?.set(layer);
        this.injectedIsShowCurrentLayer?.set(true);
      }
    },
    getLayers() {
      if (this.injectedLayerList) {
        this.isLoading = true;
        this.isError = false;
        axios
          .get(`${this.apiUrl}/geos/layers/v2`, { timeout: 15000 })
          .then((res: AxiosResponse<GetAllLayerResDto>) => {
            const resData = res.data as GetAllLayerResDto;

            const layerList = new Map<LayerTitle, LayerDto>();

            resData.result.forEach((layer) => {
              if (layer.title === "Country Specific") {
                const items = new Map<number, LayerItemDto>();

                layer.items.global.forEach((layerItem) => {
                  // const items = new Map<number, LayerItemDto>();

                  if (!layerItem.has_child) return;

                  layerItem.child.forEach((chil) => {
                    // @ts-ignore
                    const temp = {
                      ...chil,
                    } as LayerItemChildResDto;

                    const newObj = {
                      citation: temp.citation,
                      content_date: temp.content_date,
                      data_format: temp.data_format,
                      description: temp.description,
                      disclaimer: temp.disclaimer,
                      format: temp.gs_format,
                      id: temp.layer_id,
                      layers: temp.gs_name,
                      matrix_set: temp.matrix_set,
                      name: temp.layer_name,
                      service: temp.gs_type,
                      source: temp.source,
                      source_link: temp.source_link,
                      spatial_resolution: temp.spatial_resolution,
                      srs: temp.gs_srs,
                      styles: temp.gs_style,
                      url: temp.gs_url,
                      version: temp.gs_version,
                      short_description: temp.short_description,
                      child: [],
                      has_child: false,
                      parent_id: temp.parent_id,
                      parent_name: layerItem.name,
                      groupTitle: "Country Specific",
                    } as LayerItemDto;

                    items.set(temp.layer_id, newObj);
                  });
                });

                layerList.set(layer.title, { ...layer, items });

                return;
              }

              const items = new Map<number, LayerItemDto>();

              layer.items.global.forEach((layerItem) => {
                items.set(layerItem.id, {
                  ...layerItem,
                  groupTitle: layer.title,
                });
              });

              layerList.set(layer.title, { ...layer, items });
            });

            this.injectedLayerList?.set(layerList);
          })
          .catch((err) => {
            alert(err);
            this.isError = true;
          })
          .finally(() => (this.isLoading = false));
      }
    },
  },
  mounted() {
    this.getLayers();
  },
  computed: {
    translatedLayer() {
      const layerGroups = toRaw(
        this.$tm("layer.layerGroups"),
      ) as LayerGroupDto[];
      const result = new Map<number, LayerGroupDto>();
      layerGroups.forEach((x) => {
        result.set(x.order_no, x);
      });
      return result;
    },
  },
});
</script>

<template>
  <section id="sidebar-layer">
    <!-- <button
      class="btn btn-sm rounded-0 fs-9 fw-bold"
      :class="
        injectedIsShowDataAnalyzer?.get()
          ? 'btn-green-darker'
          : 'btn-green-primary'
      "
      @click="getLayers()"
    >
      Click ini
    </button> -->
    <div v-if="isLoading" class="all-center pt-3">
      <div class="spinner-border text-white" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
    <div v-else-if="isError" class="all-center pt-3 fs-1 text-white">
      <NbsIconMapRefresh role="button" @click="getLayers" />
    </div>
    <div v-else class="bg-neutral-100 d-flex flex-column" style="gap: 1px">
      <button
        class="btn btn-sm rounded-0 fs-9 fw-bold"
        :class="
          injectedIsShowDataAnalyzer?.get()
            ? 'btn-green-darker'
            : 'btn-green-primary'
        "
        @click="
          () => {
            injectedIsShowDataAnalyzer?.set(!injectedIsShowDataAnalyzer?.get());
            injectedIsShowCurrentLayer?.set(false);
            injectedCurrentLayer?.set(null);
            // setTimeout(() => {
            // }, 200);
          }
        "
      >
        {{ $t("interactiveMap.O1") }}
      </button>
      <button
        v-for="[key, value] in injectedLayerList?.get()"
        :key="key"
        class="btn border-0 text-green-lighter rounded-0 fs-9 w-100 all-center flex-column gap-1"
        :class="handleButtonColor(value)"
        style="height: 90px"
        type="button"
        @click="() => toggleCurrentLayer(value)"
      >
        <img
          :src="value.group_image"
          :alt="value.title"
          size="14px"
          style="width: 30px"
          class="h-auto"
        />
        <p class="fs-9">{{ value.title }}</p>
        <!-- <p class="fs-9">{{ translatedLayer.get(value.order_no)?.title }}</p> -->
      </button>
    </div>
  </section>
</template>
