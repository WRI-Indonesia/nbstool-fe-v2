<script lang="ts">
import draggable from "vuedraggable";
// import Popper from "vue3-popper";
import { ImageWMS, WMTS } from "ol/source";
import ImageLayer from "ol/layer/Image";
import TileLayer from "ol/layer/Tile";
import { getTopLeft, getWidth } from "ol/extent";
import { get as getProjection } from "ol/proj";
import WMTSTileGrid from "ol/tilegrid/WMTS";
import { getVectorContext } from "ol/render";
import { Fill, Style } from "ol/style";

import {
  currentLayerProvider,
  idsLoadingProvider,
  isShowLayerListProvider,
  legendListProvider,
  mapProvider,
  type TCurrentLayerProvider,
  type TIdsLoadingProvider,
  type TIsShowLayerListProvider,
  TLegendListProvider,
  TMapProvider,
  TVectorLayerProvider,
  vectorLayerProvider,
} from "~/components/map/provider";
import type {
  GetLegendUrlRes,
  LegendDto,
  LegendItemDto,
} from "~/models/interactive-map/legend";
import { LayerLegendDto, LayerItemDto } from "~/components/map/sidebar/layer";

const style = new Style({
  fill: new Fill({
    color: "black",
  }),
});

export default defineNuxtComponent({
  components: { draggable },
  setup() {
    const injectedIdsLoading = inject<TIdsLoadingProvider>(idsLoadingProvider);
    const injectedCurrentLayer =
      inject<TCurrentLayerProvider>(currentLayerProvider);
    const injectedIsShowLayerList = inject<TIsShowLayerListProvider>(
      isShowLayerListProvider,
    );
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedLegendList = inject<TLegendListProvider>(legendListProvider);
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);

    return {
      injectedIdsLoading,
      injectedCurrentLayer,
      injectedIsShowLayerList,
      injectedMap,
      injectedLegendList,
      injectedVectorLayer,
    };
  },
  data() {
    return {
      timeout: null as null | number | NodeJS.Timeout,
    };
  },
  methods: {
    debounce(fn: Function, delay: number): void {
      if (this.timeout) clearTimeout(this.timeout);

      this.timeout = setTimeout(() => {
        fn();
      }, delay); // delay
    },
    toggleChevron(layerId: number) {
      const chevron = document.getElementById(
        `layer-list-item-${layerId}-chevron`,
      );

      if (!chevron) return;

      chevron?.classList.toggle("rotate-chevron");
    },
    // isChild(item: LayerItemDto | LayerItemChildDto): item is LayerItemChildDto {
    //   return (item as LayerItemChildDto).parent_id !== undefined;
    // },
    async getItemLegend(
      source: ImageWMS,
      item: LayerItemDto,
    ): Promise<LegendDto | undefined> {
      // const isItemChild = this.isChild(item);

      const data: GetLegendUrlRes = await $fetch(
        (
          source.getLegendUrl(undefined, {
            FORMAT: "application/json",
          }) as string
        ).replace(item.url.replace("?", ""), "/layer/nbs/wms?"),
        {
          method: "GET",
        },
      );

      const rules = data.Legend[0].rules;
      const symbolize = rules[0].symbolizers[0];

      if (rules.length && rules[0].symbolizers.length) {
        if (symbolize && "Raster" in symbolize) {
          const entries = symbolize.Raster.colormap.entries;

          if (symbolize.Raster.colormap.type === "values") {
            const items = entries.map((entry) => ({
              name: entry.label,
              color: entry.color,
            }));

            return {
              id: item.id,
              source: item.source,
              title: item.name,
              items,
              isGradient: false,
              visible: true,
              opacity: 1,
              filterToPolygon: false,
            };
          }

          const items = entries.map((entry) => ({
            name: entry.label,
            color: entry.color,
          }));
          // const items = [
          //   {
          //     name: entries[0].label,
          //   },
          //   {
          //     name: entries[entries.length - 1].label,
          //   },
          // ];
          const colors = entries.map((entry) => entry.color);

          return {
            id: item.id,
            source: item.source,
            title: item.name,
            items,
            colors,
            isGradient: true,
            visible: true,
            opacity: 1,
            filterToPolygon: false,
          };
        }

        if (symbolize && "Polygon" in symbolize) {
          const items: LegendItemDto[] = rules
            .filter((x) => x.symbolizers.length)
            .map((rule) => {
              let color;
              if ("Polygon" in rule.symbolizers[0]) {
                const poly = rule.symbolizers[0].Polygon;
                color =
                  !poly["fill-opacity"] || poly["fill-opacity"] === "0"
                    ? poly.stroke
                    : poly.fill;
              }
              const name = rule.title ?? rule.name;

              return { name, color };
            });

          return {
            id: item.id,
            source: item.source,
            title: item.name,
            items,
            isGradient: false,
            visible: true,
            opacity: 1,
            filterToPolygon: false,
          };
        }

        if (symbolize && "Point" in symbolize) {
          return {
            id: item.id,
            title: item.name,
            source: item.source,
            isGradient: false,
            visible: true,
            opacity: 1,
            filterToPolygon: false,
            items: [
              {
                name: item.name,
                color: symbolize.Point.graphics[0].fill,
              },
            ],
          };
        }
      }
    },
    toggleLayer(id: number) {
      const idsLoading = this.injectedIdsLoading;
      idsLoading?.set([...idsLoading.get(), id]);

      this.debounce(async () => {
        const currentLayer = this.injectedCurrentLayer?.get();
        const item = currentLayer?.items?.get(id);
        const map = this.injectedMap?.get();
        const legendList = this.injectedLegendList;
        if (item && map && idsLoading && legendList && currentLayer) {
          if (item.isChecked && item.wms && item.legend) {
            // close
            map.removeLayer(item.wms);
            item.isChecked = false;
            item?.wms?.set("filtered", false);
            item.legend.filterToPolygon = false;

            legendList.set(legendList.get().filter((x) => x.id !== id));
          } else {
            // open
            if (!item.wms) {
              let imgLayer: ImageLayer<ImageWMS> | TileLayer<WMTS>;
              // first time toggle on for wms or wmts
              if (item.service === "WMTS") {
                const projection = getProjection("EPSG:3857");
                if (!projection) return;
                const projectionExtent = projection.getExtent();
                const size = getWidth(projectionExtent) / 256;
                const resolutions = new Array(19);
                const matrixIds = new Array(19);
                for (let z = 0; z < 19; ++z) {
                  // generate resolutions and matrixIds arrays for this WMTS
                  resolutions[z] = size / Math.pow(2, z);
                  matrixIds[z] = z;
                }

                const source = new WMTS({
                  url: item.url.replace(item.url, "/layer/gwc/service/wmts?"),
                  layer: item.layers,
                  matrixSet: item.matrix_set,
                  format: item.format,
                  projection: item.srs,
                  style: item.styles,
                  tileGrid: new WMTSTileGrid({
                    origin: getTopLeft(projectionExtent),
                    resolutions,
                    matrixIds,
                  }),
                });

                // source.on("tileloadstart", () => {
                //   if (!idsLoading.get().includes(id)) {
                //     idsLoading.set([...idsLoading.get(), id]);
                //   }
                // });

                source.on("tileloadend", () => {
                  idsLoading.set(idsLoading.get().filter((x) => x !== id));
                });

                imgLayer = new TileLayer({
                  source,
                  className: `${item.name}-class filterable`,
                });
              } else {
                const source = new ImageWMS({
                  url: "/layer/nbs/wms",
                  params: {
                    LAYERS: item.layers,
                    VERSION: item.version,
                    FORMAT: item.format,
                    SRS: item.srs,
                  },
                  serverType: "geoserver",
                });

                // source.on("imageloadstart", () => {
                //   if (!idsLoading.get().includes(id)) {
                //     idsLoading.set([...idsLoading.get(), id]);
                //   }
                // });

                source.on("imageloadend", () => {
                  idsLoading.set(idsLoading.get().filter((x) => x !== id));
                });

                imgLayer = new ImageLayer({
                  source,
                  className: `${item.name}-class filterable`,
                });
              }
              imgLayer.set("name", item.name);
              imgLayer.set("filtered", false);
              item.wms = imgLayer;
              map.addLayer(imgLayer);

              const vl = this.injectedVectorLayer;

              imgLayer.on("postrender", function (e) {
                const properties = imgLayer.getProperties();
                if (properties?.filtered && properties?.filtered === true) {
                  const vectorContext = getVectorContext(e);
                  const context = e.context;
                  if (context instanceof CanvasRenderingContext2D && vl) {
                    context.globalCompositeOperation = "destination-in";

                    vl
                      ?.get()
                      ?.getSource()
                      ?.forEachFeature(function (feature) {
                        vectorContext.drawFeature(feature, style);
                      });
                    context.globalCompositeOperation = "source-over";
                  }
                }
              });
            } else {
              map.addLayer(item?.wms);

              const vl = this.injectedVectorLayer;

              item?.wms?.on("postrender", function (e) {
                const properties = item?.wms?.getProperties();
                if (properties?.filtered && properties?.filtered === true) {
                  const vectorContext = getVectorContext(e);
                  const context = e.context;
                  if (context instanceof CanvasRenderingContext2D && vl) {
                    context.globalCompositeOperation = "destination-in";

                    vl
                      ?.get()
                      ?.getSource()
                      ?.forEachFeature(function (feature) {
                        vectorContext.drawFeature(feature, style);
                      });
                    context.globalCompositeOperation = "source-over";
                  }
                }
              });
            }

            if (!item.legend) {
              // first time toggle on for wms
              try {
                if (item.service === "WMTS") {
                  const source = new ImageWMS({
                    url: "/layer/nbs/wms",
                    params: {
                      LAYERS: item.layers,
                      VERSION: item.version,
                      FORMAT: item.format,
                      SRS: item.srs,
                    },
                    serverType: "geoserver",
                  });
                  item.legend = await this.getItemLegend(
                    source as ImageWMS,
                    item,
                  );
                } else {
                  const source = item.wms.getSource();
                  if (source) {
                    item.legend = await this.getItemLegend(
                      source as ImageWMS,
                      item,
                    );
                  }
                }
              } catch (e) {
                alert("502: Geoserver Error, Failed get legend!");
                item.legend = undefined;
                item.isChecked = false;
                map.removeLayer(item.wms);
                idsLoading.set(idsLoading.get().filter((x) => x !== id));
              }
            }

            if (item.legend && item.wms && !item.isChecked) {
              const layerLegend: LayerLegendDto = {
                ...item,
                legend: item.legend,
                wms: item.wms,
                isChecked: item.isChecked ?? false,
              };

              const expandButton = document.getElementById(
                "legendCollapseButton",
              );

              if (expandButton?.className.includes("collapsed")) {
                expandButton?.click();
              }

              legendList.set([layerLegend, ...legendList.get()]);
              item.isChecked = true;
            }
          }

          currentLayer.items.set(id, item);
          this.injectedCurrentLayer?.set(currentLayer);
        }

        idsLoading?.set(idsLoading?.get().filter((x) => x !== id));
      }, 500);
    },
  },
  computed: {
    //   translatedLayer() {
    //     const layerItems = toRaw(
    //       this.$tm("layer.layerItems"),
    //     ) as TranslateLayerItemDo[];
    //     const result = new Map<number, TranslateLayerItemDo>();
    //     layerItems.forEach((x) => {
    //       result.set(x.id, x);
    //     });
    //     return result;
    //   },
    countrySpecificSubmenu() {
      const submenus: Record<string, LayerItemDto[]> = {};

      if (this.injectedCurrentLayer?.get()?.title !== "Country Specific")
        return {};

      this.injectedCurrentLayer?.get()?.items.forEach((item) => {
        if (item.parent_name === undefined) return;

        const temp = submenus[item.parent_name || ""] || [];
        temp.push(item);

        submenus[item.parent_name || ""] = temp;
      });

      return submenus;
    },
  },
});
</script>

<template>
  <section
    id="layer-list"
    class="w-3xs text-white bg-neutral-100 rounded-bottom-3"
    style="border-top-left-radius: 0.5rem"
  >
    <h6
      class="bg-green-darker text-center all-center p-3"
      style="border-top-left-radius: 0.5rem; height: 50px"
    >
      {{ $t("interactiveMap.O3") }}
    </h6>
    <div
      class="d-flex flex-column overflow-auto rounded-bottom-3"
      :class="{
        'layer-list-max-height': injectedIsShowLayerList?.get(),
      }"
      style="gap: 1px; transition: max-height 0.2s ease-in-out"
    >
      <div v-if="injectedCurrentLayer?.get()?.title === 'Country Specific'">
        <div
          v-for="[key, value] in Object.entries(countrySpecificSubmenu)"
          :key="`country-specific-sub-${key}`"
        >
          <div class="bg-green-primary">
            <div
              :id="`layer-list-item-${value[0].parent_id}`"
              data-bs-toggle="collapse"
              :data-bs-target="`#layer-list-item-${value[0].parent_id}-collapse`"
              aria-expanded="false"
              :aria-controls="`#layer-list-item-${value[0].parent_id}-collapse`"
              @click="toggleChevron(value[0].parent_id || -1)"
            >
              <div class="p-3 d-flex justify-content-between align-items-start">
                <p class="fs-8 mb-1">{{ value[0].parent_name }}</p>

                <Icon
                  :id="`layer-list-item-${value[0].parent_id}-chevron`"
                  name="mdi:chevron-down"
                  class="chevron fs-5"
                  size="26px"
                />
              </div>
            </div>

            <div
              :id="`layer-list-item-${value[0].parent_id}-collapse`"
              class="collapse px-3 pb-3"
            >
              <div class="d-flex flex-column gap-2">
                <div
                  v-for="item in value"
                  :key="`${value[0].parent_id}-layer-list-child-${item.id}`"
                  class="d-flex flex-row justify-content-between align-items-start"
                >
                  <div style="width: 40px">
                    <div
                      v-if="!injectedIdsLoading?.get().includes(item.id)"
                      class="form-check form-switch"
                    >
                      <input
                        class="form-check-input pointer"
                        type="checkbox"
                        role="switch"
                        :checked="item.isChecked"
                        @change="
                          () => {
                            toggleLayer(item.id);
                          }
                        "
                      />
                    </div>
                    <div
                      v-else
                      class="spinner-border spinner-border-sm text-light ms-1"
                      role="status"
                    >
                      <span class="visually-hidden">Loading...</span>
                    </div>
                  </div>
                  <div class="flex-1" style="margin-top: 2px">
                    <p class="fs-8 mb-1">{{ item.name }}</p>
                    <p class="fs-9 fw-light text-ellipsis-3-line">
                      {{ item.short_description }}
                    </p>
                  </div>
                  <Popper placement="right-start">
                    <NbsIconMapInfo
                      class="pointer darken-hover"
                      style="width: 20px; height: 20px"
                    />
                    <template #content>
                      <div
                        class="bg-white border border-black rounded-3 border-1 p-3 popover-content overflow-y-scroll"
                        style="max-height: 50vh"
                      >
                        <div
                          class="d-flex flex-row align-items-center text-black gap-1"
                        >
                          <NbsIconMapInfo
                            class="text-secondary"
                            style="margin-top: 2px"
                          />
                          <h6>{{ $t("interactiveMap.LD1") }}</h6>
                        </div>
                        <hr style="opacity: 1" class="border-1 border-black" />
                        <div class="d-flex flex-column">
                          <p class="text-neutral-600 fs-8 fw-bolder"></p>
                          <p
                            class="text-neutral-600 fs-9 mb-2"
                            style="text-align: justify"
                          >
                            {{ item.description }}
                          </p>

                          <b
                            class="text-neutral-600 fs-9"
                            style="text-align: justify"
                          >
                            {{ $t("interactiveMap.LD2") }}
                          </b>
                          <p
                            class="text-neutral-600 fs-9 mb-2"
                            style="text-align: justify"
                          >
                            {{
                              item.content_date === "" || !item.content_date
                                ? "-"
                                : item.content_date
                            }}
                          </p>
                          <b
                            class="text-neutral-600 fs-9"
                            style="text-align: justify"
                          >
                            {{ $t("interactiveMap.LD3") }}
                          </b>
                          <p
                            class="text-neutral-600 fs-9 mb-2"
                            style="text-align: justify"
                          >
                            {{
                              item.spatial_resolution === "" ||
                              !item.spatial_resolution
                                ? "-"
                                : item.spatial_resolution
                            }}
                          </p>
                          <b class="text-neutral-600 fs-9">
                            {{ $t("interactiveMap.LD4") }}
                          </b>
                          <p
                            class="text-neutral-600 fs-9 mb-2"
                            style="text-align: justify"
                          >
                            {{ item.disclaimer }}
                          </p>

                          <b
                            class="text-neutral-600 fs-9"
                            style="text-align: justify"
                          >
                            {{ $t("interactiveMap.LD5") }}
                          </b>
                          <p
                            class="text-neutral-600 fs-10"
                            style="text-align: justify"
                          >
                            {{ item.source }}
                          </p>
                        </div>
                      </div>
                    </template>
                  </Popper>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <div
          v-for="[key, value] in injectedCurrentLayer?.get()?.items"
          :key="key"
          class=""
        >
          <!-- v-if="!value.has_child" -->
          <div
            class="bg-green-primary p-3 d-flex justify-content-between align-items-start"
          >
            <div style="width: 40px">
              <div
                v-if="!injectedIdsLoading?.get().includes(value.id)"
                class="form-check form-switch"
              >
                <input
                  class="form-check-input pointer"
                  type="checkbox"
                  role="switch"
                  :checked="value.isChecked"
                  @change="
                    () => {
                      toggleLayer(value.id);
                    }
                  "
                />
              </div>
              <div
                v-else
                class="spinner-border spinner-border-sm text-light ms-1"
                role="status"
              >
                <span class="visually-hidden">Loading...</span>
              </div>
            </div>
            <div class="flex-1" style="margin-top: 2px">
              <p class="fs-8 mb-1">{{ value.name }}</p>
              <p class="fs-9 fw-light text-ellipsis-3-line">
                {{ value.short_description }}
              </p>
            </div>
            <Popper placement="right-start">
              <NbsIconMapInfo
                class="pointer darken-hover"
                style="width: 20px; height: 20px"
              />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content overflow-y-scroll"
                  style="max-height: 50vh"
                >
                  <div
                    class="d-flex flex-row align-items-center text-black gap-1"
                  >
                    <NbsIconMapInfo
                      class="text-secondary"
                      style="margin-top: 2px"
                    />
                    <h6>{{ $t("interactiveMap.LD1") }}</h6>
                  </div>
                  <hr style="opacity: 1" class="border-1 border-black" />
                  <div class="d-flex flex-column">
                    <p class="text-neutral-600 fs-8 fw-bolder">
                      <!-- {{ translatedLayer.get(value.id)?.name }} -->
                    </p>
                    <p
                      class="text-neutral-600 fs-9 mb-2"
                      style="text-align: justify"
                    >
                      {{ value.description }}
                      <!-- {{ translatedLayer.get(value.id)?.description ?? "-" }} -->
                    </p>

                    <b
                      class="text-neutral-600 fs-9"
                      style="text-align: justify"
                    >
                      {{ $t("interactiveMap.LD2") }}
                    </b>
                    <p
                      class="text-neutral-600 fs-9 mb-2"
                      style="text-align: justify"
                    >
                      {{
                        value.content_date === "" || !value.content_date
                          ? "-"
                          : value.content_date
                      }}
                    </p>
                    <b
                      class="text-neutral-600 fs-9"
                      style="text-align: justify"
                    >
                      {{ $t("interactiveMap.LD3") }}
                    </b>
                    <p
                      class="text-neutral-600 fs-9 mb-2"
                      style="text-align: justify"
                    >
                      {{
                        value.spatial_resolution === "" ||
                        !value.spatial_resolution
                          ? "-"
                          : value.spatial_resolution
                      }}
                    </p>
                    <b class="text-neutral-600 fs-9">
                      {{ $t("interactiveMap.LD4") }}
                    </b>
                    <p
                      class="text-neutral-600 fs-9 mb-2"
                      style="text-align: justify"
                    >
                      <!-- {{
                    translatedLayer.get(value.id)?.disclaimer === ""
                      ? "-"
                      : translatedLayer.get(value.id)?.disclaimer
                  }} -->
                      {{ value.disclaimer }}
                    </p>

                    <b
                      class="text-neutral-600 fs-9"
                      style="text-align: justify"
                    >
                      {{ $t("interactiveMap.LD5") }}
                    </b>
                    <p
                      class="text-neutral-600 fs-10"
                      style="text-align: justify"
                    >
                      {{ value.source }}
                      <!-- {{
                    translatedLayer.get(value.id)?.source === ""
                      ? "-"
                      : translatedLayer.get(value.id)?.source
                  }} -->
                    </p>
                  </div>
                </div>
              </template>
            </Popper>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}

.form-switch .form-check-input:checked {
  --bs-form-switch-bg: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'><circle r='3' fill='rgba%287, 127, 104, 1%29'/></svg>");
}

.form-check-input:checked {
  border-color: #f7f9fc;
  background-color: #f7f9fc;
}

.form-check-input:focus {
  box-shadow: none;
  border-color: #f7f9fc;
  --bs-form-switch-bg: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='-4 -4 8 8'%3e%3ccircle r='3' fill='rgba%280, 0, 0, 0.25%29'/%3e%3c/svg%3e");
}

.layer-list-max-height {
  max-height: 500px;

  @media screen and (max-height: 700px) {
    max-height: 400px;
  }

  @media screen and (max-height: 576px) {
    max-height: 45vh;
  }
}

.chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(0deg);
}
.rotate-chevron {
  transition: transform 0.5s ease-in-out;
  transform: rotate(180deg);
}
</style>
~/models/cms/interactive-map/layer.dto
