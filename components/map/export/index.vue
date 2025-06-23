<script lang="ts">
import Map from "ol/Map";
import { OSM, XYZ } from "ol/source";
import TileLayer from "ol/layer/Tile";
import { ScaleLine } from "ol/control";
import { Group } from "ol/layer";
import html2canvas from "html2canvas";
import * as yup from "yup";
import { useForm, Form as VeeForm, ErrorMessage, Field } from "vee-validate";
import axios, { AxiosResponse } from "axios";

import { LegendItemDto } from "~/models/interactive-map/legend";
import {
  currentBasemapProvider,
  layerListProvider,
  legendListProvider,
  mapProvider,
  polygonProvider,
  TCurrentBasemap,
  TLayerListProvider,
  TLegendListProvider,
  TMapProvider,
  TPolygonProvider,
} from "~/components/map/provider";
import logo from "@/assets/images/logos/scene-black.png";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: {
    VeeForm,
    ErrorMessage,
    Field,
  },
  setup() {
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedLegendList = inject<TLegendListProvider>(legendListProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);
    const injectedLayerList = inject<TLayerListProvider>(layerListProvider);
    const injectedCurrentBasemap = inject<TCurrentBasemap>(
      currentBasemapProvider,
    );

    const config = useRuntimeConfig();
    const auth = useAuthStore();

    return {
      injectedMap,
      injectedLegendList,
      injectedPolygon,
      injectedLayerList,
      injectedCurrentBasemap,
      auth,
      apiUrl: config.public.apiUrl,
    };
  },
  data() {
    const form = useForm<{ name: string }>({
      initialValues: {
        name: "",
      },
      validationSchema: yup.object().shape({
        name: yup.string().required(),
      }),
    });
    return {
      map: null as Map | null,
      showModal: false,
      typeScale: "scaleline",
      logoPath: null as string | null,
      logo,
      form,
      pdfLoading: false,
      // submitType: "",
    };
  },
  methods: {
    onPrint() {
      window.print();
    },
    getLegendTitle(id: number): string {
      let title: string = "";
      this.injectedLegendList?.get().forEach((layer) => {
        if (layer.id === id) title = layer.name;
      });
      return title;
    },
    saveAs(uri: string, filename: string) {
      const link = document.createElement("a");
      if (typeof link.download === "string") {
        link.href = uri;
        link.download = filename;

        // Firefox requires the link to be in the body
        document.body.appendChild(link);

        // Simulate click
        link.click();

        // Remove the link when done
        document.body.removeChild(link);
      } else {
        window.open(uri);
      }
    },
    onSubmit(e: Event, type: string) {
      e.preventDefault();
      this.form.submitForm().then(async () => {
        if (Object.keys(this.form.errors).length === 0) {
          if (type === "image") {
            const el = document.getElementById("section-to-print");
            const titleEl = document.getElementById("map-export-title");
            const sourceEl = document.getElementById("map-export-source");
            if (!el || !titleEl || !sourceEl) return;
            try {
              // custom temporary class for screenshot
              titleEl.classList.remove("d-none");
              el.classList.add("p-3");
              sourceEl.classList.remove("d-none");

              const canvas = await html2canvas(el);
              // Convert canvas to data URL
              const dataURL = canvas.toDataURL();

              // Trigger download
              this.saveAs(dataURL, "map-export.png");
            } catch (error) {
              alert("Error capturing and downloading:" + error);
            } finally {
              // remove temporary custom classfor screenshot
              titleEl.classList.add("d-none");
              el.classList.remove("p-3");
              sourceEl.classList.add("d-none");
            }
          } else if (type === "pdf") {
            const layerLegendList = this.injectedLegendList?.get();

            // console.log(
            //   "legendd",
            //   layerLegendList?.map((item) => item.layers),
            // );

            const sessionId = this.auth.sessionId ?? "";

            const data = {
              session_id: sessionId,
              layers:
                layerLegendList?.map((item) => item.layers).join(",") || "",
              title: this.form.values.name || "",
            };

            axios
              .get(
                `${this.apiUrl}/documents/geopdf?${new URLSearchParams(data).toString()}`,
                {
                  responseType: "blob",
                },
              )
              .then((res: AxiosResponse) => {
                const url = URL.createObjectURL(res.data);
                const a = document.createElement("a");
                a.download = "geopdf.pdf";
                a.href = url;
                a.target = "_self";

                a.click();

                setTimeout(function () {
                  a.remove();
                  URL.revokeObjectURL(url);
                }, 100);
              })
              .catch((err) => alert(err.message))
              .finally(() => (this.$data.pdfLoading = false));
          }
        }
      });
    },
  },
  computed: {
    getLegends() {
      const items: {
        type: string;
        data: LegendItemDto[];
        colors?: string[];
      }[] = [];
      const source: string[] = [];
      const legends = this.injectedLegendList?.get() ?? [];
      for (let i = 0; i < legends.length; i += 1) {
        if (legends[i].source) {
          source.push(legends[i].source);
        }
        items.push({
          type: "title",
          data: [{ name: this.getLegendTitle(legends[i].id) }],
        });
        if (!legends[i].legend.isGradient) {
          for (let d = 0; d < legends[i].legend.items.length; d += 1) {
            items.push({ type: "point", data: [legends[i].legend.items[d]] });
          }
        } else {
          items.push({
            type: "gradient",
            data: legends[i].legend.items,
            colors: legends[i].legend.colors,
          });
        }
      }
      return {
        items,
        source,
      };
    },
  },
  mounted() {
    // update map when show modal
    const modalEl = document.getElementById("exportMapModal");
    if (modalEl) {
      modalEl.addEventListener("shown.bs.modal", () => {
        const scaleControl = new ScaleLine({
          units: "metric",
        });

        const layers =
          this.injectedMap
            ?.get()
            ?.getLayers()
            .getArray()
            .filter(
              (layer) =>
                layer.getVisible() &&
                layer.get("name") &&
                layer.get("name") !== BASEMAP_OSM_LAYER &&
                layer.get("name") !== BASEMAP_SATELLITE_LAYER,
            ) ?? [];
        this.$data.map?.setTarget(undefined);

        if (this.injectedCurrentBasemap?.get() === BASEMAP_OSM_LAYER) {
          const baseMapOSM = new TileLayer({
            source: new OSM(),
            properties: {
              name: BASEMAP_OSM_LAYER,
            },
          });

          this.$data.map = new Map({
            target: "map-export",
            view: this.injectedMap?.get()?.getView(),
            layers: [baseMapOSM, ...layers],
            controls: [scaleControl],
            interactions: [],
          });

          return;
        }

        if (this.injectedCurrentBasemap?.get() === BASEMAP_SATELLITE_LAYER) {
          const baseMapSatellite = new Group({
            layers: [
              new TileLayer({
                source: new XYZ({
                  url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
                  attributions:
                    "Esri, HERE, Garmin, © OpenStreetMap contributors, and the GIS User Community",
                  crossOrigin: "anonymous",
                }),
              }),
              new TileLayer({
                source: new XYZ({
                  url: "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
                  crossOrigin: "anonymous",
                }),
              }),
            ],
            properties: {
              name: BASEMAP_SATELLITE_LAYER,
            },
          });

          this.$data.map = new Map({
            target: "map-export",
            view: this.injectedMap?.get()?.getView(),
            layers: [baseMapSatellite, ...layers],
            controls: [scaleControl],
            interactions: [],
          });
        }
      });
    }
  },
});
</script>

<template>
  <div
    id="exportMapModal"
    class="modal fade modal-xl"
    tabindex="-1"
    aria-labelledby="exportMapModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content rounded-3">
        <div
          class="modal-header justify-content-center position-relative border-0 mb-0 pb-0"
        >
          <div class="position-absolute pr-3 end-0 top-0 mt-3">
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div
            class="d-flex justify-content-between w-100 mt-4 gap-3 align-items-start"
          >
            <div class="flex-1">
              <h5 id="exportMapLabel" class="mb-1">
                {{ $t("interactiveMap.E1") }}
              </h5>
              <p class="fs-8 max-w-xs">
                {{ $t("interactiveMap.E2") }}
              </p>
            </div>
            <img :src="logo" alt="logo" :width="128" />
          </div>
        </div>
        <div class="modal-body">
          <!-- TOP SECTION -->
          <section id="section-to-print">
            <p id="map-export-title" class="text-center mb-3 fs-4 d-none">
              {{ form.values.name }}
            </p>
            <div class="w-100 position-relative" style="height: 500px">
              <!-- NORTH ICON -->
              <img
                crossorigin="anonymous"
                src="@/assets/images/north.png"
                class="north-icon"
              />

              <!-- LEGEND LIST -->
              <div
                v-if="getLegends.items.length"
                class="gap-1 p-1 fs-10 legend-container border border-green-primary bg-white"
              >
                <div
                  v-for="(legend, idx) in getLegends.items"
                  :key="JSON.stringify(legend)"
                  style="width: 150px"
                >
                  <div
                    v-if="legend.type === 'title'"
                    class="fw-bold"
                    :class="{ 'mt-1': idx !== 0 }"
                  >
                    {{ legend.data[0].name }}
                  </div>
                  <div
                    v-else-if="legend.type !== 'gradient'"
                    class="d-flex gap-1 align-items-center"
                  >
                    <div
                      class="rounded-circle"
                      :style="{
                        backgroundColor: legend.data[0].color,
                        width: '10px',
                        height: '10px',
                      }"
                    ></div>
                    <div class="flex-1">{{ legend.data[0].name }}</div>
                  </div>
                  <div
                    v-else-if="legend.colors"
                    class="d-flex flex-row gap-1 px-1"
                  >
                    <div
                      class="gradient-bar"
                      :style="colorsToStyleVertical(legend.colors)"
                    />
                    <div class="d-flex flex-column justify-content-between">
                      <div
                        v-for="(item, index) in legend.data"
                        :key="'gradient' + item.name + item.color + index"
                        :class="item.name ? '' : 'invisible'"
                      >
                        {{ item.name ? item.name : "|" }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- MAP -->
              <div
                id="map-export"
                class="w-100 h-100 border border-green-primary"
              ></div>
            </div>
            <div
              id="map-export-source"
              class="d-flex gap-3 mt-3 justify-content-between d-none"
            >
              <div class="fs-8 flex-1 fw-light">
                <p>{{ $t("interactiveMap.LD4") }}:</p>
                <p>
                  {{ [...new Set(getLegends.source)].join(", ") }}
                </p>
              </div>
              <img :src="logo" alt="logo" :width="128" />
            </div>
          </section>

          <!-- BOTTOM SECTION -->
          <form class="row mt-1 gy-3">
            <!-- @submit="onSubmit" -->
            <div class="col-md-6">
              <div class="fs-8 mt-1 fw-light">
                <p>{{ $t("interactiveMap.LD5") }}:</p>
                <p>
                  {{ [...new Set(getLegends.source)].join(", ") }}
                </p>
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3">
                <label for="map-export-name" class="fs-8">{{
                  $t("interactiveMap.E3")
                }}</label>
                <br />
                <Field
                  id="map-export-name"
                  name="name"
                  :placeholder="$t('interactiveMap.E4')"
                  class="form-control form-control-sm"
                  autocomplete="off"
                />
                <p
                  :class="form.errors.name ? 'text-danger fs-9 mt-1' : 'd-none'"
                >
                  {{ $t("interactiveMap.E5") }}
                </p>
              </div>
              <div class="d-flex flex-row gap-2">
                <button
                  class="btn btn-green-primary btn-sm w-100 rounded-pill fs-8"
                  @click="
                    (e: Event) => {
                      onSubmit(e, 'image');
                    }
                  "
                >
                  <!-- {{ $t("interactiveMap.E6") }} -->
                  Export area as Image
                </button>
                <button
                  class="btn btn-green-primary btn-sm w-100 rounded-pill fs-8"
                  @click="
                    (e: Event) => {
                      onSubmit(e, 'pdf');
                    }
                  "
                >
                  <!-- {{ $t("interactiveMap.E6") }} -->
                  Export area as GeoPDF
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.gradient-bar {
  width: 15px;
}
.north-icon {
  position: absolute;
  z-index: 1;
  top: 10px;
  left: 10px;
  width: 20px;
}

.legend-container {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  position: absolute;
  z-index: 1;
  bottom: 10px;
  right: 10px;
  max-height: 350px;
}
</style>
<style lang="scss">
@media print {
  body {
    visibility: hidden;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  #section-to-print {
    visibility: visible;
  }
}
</style>
