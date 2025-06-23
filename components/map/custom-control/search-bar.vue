<script lang="ts">
import axios, { AxiosResponse } from "axios";
import { fromLonLat } from "ol/proj";
import {
  mapProvider,
  polygonProvider,
  stageProvider,
  TMapProvider,
  TPolygonProvider,
  TStageProvider,
  TVectorLayerProvider,
  vectorLayerProvider,
} from "../provider";

const DEFAULT_TIMEOUT = 2000;
const CHARACTER_LIMIT = 3;

export default defineNuxtComponent({
  setup() {
    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedMap = inject<TMapProvider>(mapProvider);
    const injectedVectorLayer =
      inject<TVectorLayerProvider>(vectorLayerProvider);
    const injectedPolygon = inject<TPolygonProvider>(polygonProvider);

    const config = useRuntimeConfig();

    const { mutate, isPending } = useSearchLocationMutation(
      config.public.apiUrl,
    );

    return {
      mutate,
      isPending,
      apiUrl: config.public.apiUrl,
      injectedMap,
      injectedVectorLayer,
      injectedPolygon,
      injectedStage,
    };
  },
  data() {
    return {
      timeout: null as null | NodeJS.Timeout,
      queryResult: [] as SearchLocationItem[],
      keyword: "" as string,
      isDisabled: false,
    };
  },
  methods: {
    handleOpenDropdown() {
      if (
        document
          ?.getElementById("dropdown-menu-search-bar")
          ?.className.includes("show")
      )
        return;
      document?.getElementById("open-dropdown-button")?.click();
    },
    focusToInput() {
      document?.getElementById("search-bar-input")?.focus();
    },
    handleEnter(e: Event) {
      e.preventDefault();
    },
    handleInputFocus() {
      if (this.queryResult.length > 0) {
        setTimeout(() => {
          this.handleOpenDropdown();
          this.focusToInput();
        }, 100);
      }
    },
    listItemContent(item: SearchLocationItem) {
      if (item.location_type === "D") return `${item.location_name} - District`;
      if (item.location_type === "C") return `${item.location_name} - City`;
      if (item.location_type === "P") return `${item.location_name} - Province`;
    },
    getPolygonData(item: SearchLocationItem) {
      this.$data.isDisabled = true;
      this.$data.keyword = item.location_name;
      const data = { location_name: item.location_value };
      axios
        .post(`${this.apiUrl}/geos/map/location`, data)
        .then((res: AxiosResponse) => {
          const map = this.injectedMap?.get();
          map
            ?.getView()
            .setCenter(
              fromLonLat([
                res.data.selected_location.lat,
                res.data.selected_location.lng,
              ]),
            );

          if (item.location_type === "P") {
            map?.getView().setZoom(12);
            return;
          }
          if (item.location_type === "D" || item.location_type === "C") {
            map?.getView().setZoom(13);
          }
        })
        .finally(() => {
          this.$data.isDisabled = false;
        });
    },
  },
  computed: {
    listData() {
      if (this.isPending || (!this.isPending && this.timeout))
        return [
          {
            location_type: "loading",
            location_name: "loading",
            location_value: "loading",
          },
        ];

      return this.queryResult;
    },
  },
  watch: {
    keyword(val: string) {
      if (this.$data.isDisabled) return;
      if (val.length >= CHARACTER_LIMIT) {
        if (this.timeout) {
          clearTimeout(this.timeout);
          this.timeout = null;
        } else {
          this.handleOpenDropdown();
          this.focusToInput();
        }

        this.timeout = setTimeout(() => {
          this.mutate(
            { filter: val },
            {
              onSuccess: (data) => {
                this.queryResult = data;
                this.timeout = null;
              },
            },
          );
        }, DEFAULT_TIMEOUT);

        return;
      }

      this.queryResult = [];
      if (this.timeout) clearTimeout(this.timeout);
      this.timeout = null;
    },
  },
});
</script>

<template>
  <div class="search-bar-container w-3xs">
    <form>
      <div
        class="input-group rounded-pill bg-neutral-100 search-bar-form-container d-relative"
      >
        <input
          id="search-bar-input"
          v-model="keyword"
          type="text"
          class="form-control border-0 bg-neutral-100 rounded-pill search-bar-input mr-1 pl-4"
          placeholder="Search location..."
          :disabled="isDisabled"
          @keydown.enter="handleEnter"
          @focus="handleInputFocus"
        />
        <button
          class="d-flex flex-row align-items-center justify-content-center rounded-circle"
          type="button"
          style="width: 36px; height: 36px"
          disabled
        >
          <div>
            <NbsIconProjectManagementSearch
              v-if="!isDisabled"
              class="fs-5 text-green-primary"
            />

            <div
              v-else
              class="spinner-border text-green-primary spinner-border-sm"
              role="status"
            >
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>
        </button>
      </div>
    </form>
    <button
      id="open-dropdown-button"
      class="visually-hidden"
      type="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    ></button>
    <ul
      id="dropdown-menu-search-bar"
      class="dropdown-menu w-xs"
      aria-labelledby="dropdownMenuButton1"
    >
      <li v-if="listData.length === 0 && !isPending">
        <div class="dropdown-item">No location found</div>
      </li>
      <li
        v-for="(item, idx) in listData"
        v-else
        :key="`item.location_name-${idx}`"
      >
        <div
          v-if="item.location_type === 'loading'"
          class="dropdown-item d-flex flex-row justify-content-center align-items-center"
        >
          <div class="spinner-border text-green-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <div v-else class="dropdown-item pointer" @click="getPolygonData(item)">
          <span class="text-ellipsis-1-line">{{ item.location_name }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>
<style lang="scss">
#dropdown-menu-search-bar {
  transform: translate3d(-10px, 38px, 0px) !important;
}
</style>
