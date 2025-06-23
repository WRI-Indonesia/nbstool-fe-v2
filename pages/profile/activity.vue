<script lang="ts">
import axios from "axios";
import VueTableLite from "vue3-table-lite/ts";

import type { GetActivityResDto, ActivityObject } from "./activity";

import { useAuthStore } from "~/store/auth";

const getter = async (url: string): Promise<GetActivityResDto> =>
  await axios.get(url).then((res) => res?.data);

const DEFAULT_PAGE_SIZE = 10;

const tabItems = [
  { label: "All Activities", value: null },
  { label: "Project", value: "project" },
  { label: "Document", value: "document" },
];

export default defineNuxtComponent({
  components: {
    VueTableLite,
  },
  setup() {
    useHead({
      title: "NbS Tool: Profile - Activity",
    });

    const auth = useAuthStore();

    const dayjs = useDayjs();

    const table = reactive({
      isLoading: false,
      columns: [
        { label: "Item Name", field: "description", width: "60%" },
        {
          label: "Datetime",
          field: "created_at",
          display: function (row: { created_at: string }) {
            const day = dayjs(row?.created_at);
            return `${day.format("MMM D YYYY, HH:mm")} GMT${day.format("Z")}`;
          },
          width: "30%",
        },
        { label: "Activity Group", field: "activity_type", width: "20%" },
      ],
      pageSize: DEFAULT_PAGE_SIZE,
      rows: [] as Array<ActivityObject>,
      totalRecordCount: 0,
    });

    const tableLoadingFinish = () => {
      table.isLoading = false;
    };

    const doSearch = async (
      offset: number,
      limit: number,
      order: string,
      sort: string,
      keywords?: string,
      filter?: string,
      type?: string,
    ) => {
      const { $toast } = useNuxtApp();

      table.isLoading = true;

      const pageSize = limit;

      console.log("limit, offset", limit, offset);
      console.log("filter", filter);

      const filterBy = [];
      const filterText = [];

      if (filter && filter !== "") {
        filterBy.push("activity_type_code");
        filterText.push(filter);
      }

      if (type && type !== "") {
        filterBy.push("type");
        filterText.push(type);
      }

      const body = {
        page_index: String(Math.floor(offset / pageSize) + 1),
        page_size: String(pageSize),
        ...(keywords && keywords !== "" && keywords.length >= 3
          ? { keywords }
          : {}),
        ...(filterBy.length > 0 && filterText.length > 0
          ? {
              filter_by_col: filterBy.map((item) => String(item)).join(","),
              filter_by_text: filterText.map((item) => String(item)).join(","),
            }
          : {}),
      };

      try {
        const res: { data: GetActivityResDto } = await axios.get(
          `${config.public.apiUrl}/loggers/user/activity?${new URLSearchParams(body).toString()}`,
        );

        console.log("ress", res.data.data);

        table.rows = res.data.data;
        table.totalRecordCount = res.data?.total_records || 0;
      } catch (error) {
        console.log("Error: ", error);
        $toast.error(`Error deleting project: ${error}`);
      }
    };

    const config = useRuntimeConfig();

    doSearch(0, DEFAULT_PAGE_SIZE, "", "asc");

    return {
      auth,
      config,
      table,
      doSearch,
      tableLoadingFinish,
      DEFAULT_PAGE_SIZE,
      tabItems,
    };
  },
  mounted() {
    const router = useRouter();

    if (!this.auth.getData().isLoggedIn) {
      router.push("/project-management");
    }

    // this.getData();
    this.getItemGroups();
  },
  data() {
    return {
      search: "" as string,
      timeout: null as NodeJS.Timeout | null,
      currentTab: 0,
      loading: true,
      pageIndex: 0,
      data: [] as Array<Object>,
      groups: [] as Array<{ label: string; value: string }>,
      filterBy: null as string | null,
    };
  },
  computed: {
    filterOptions() {
      return [
        {
          field: "group",
          comparison: "!=",
          criteria:
            this.$data.currentTab === 0
              ? ""
              : this.$data.currentTab === 1
                ? "Document"
                : "Project",
        },
      ];
    },
  },
  methods: {
    bodyItemClassNameFunction(column: string): string {
      const DEFAULT = "py-3";
      if (column === "name") return `fw-medium ${DEFAULT}`;
      return `${DEFAULT}`;
    },
    headerItemClassNameFunction(): string {
      const DEFAULT = "fw-regular py-3";
      // if (header.value === "name") return `fw-medium ${DEFAULT}`;
      return `${DEFAULT}`;
    },
    handleSearchInput(e: Event) {
      const target = e.target as HTMLInputElement;

      console.log("hanlde search input");

      if (this.$data.timeout) clearTimeout(this.$data.timeout);

      this.$data.timeout = setTimeout(() => {
        this.$data.search = target.value;
        this.$data.timeout = null;

        this.doSearch(
          0,
          DEFAULT_PAGE_SIZE,
          "",
          "asc",
          target.value,
          this.$data.filterBy || undefined,
          tabItems[this.currentTab].value ?? undefined,
        );
      }, 1000);
    },
    handleFilterChange(e: Event) {
      const target = e.target as HTMLInputElement;

      console.log("hanlde filter change");

      this.$data.filterBy = target.value;

      this.doSearch(
        0,
        DEFAULT_PAGE_SIZE,
        "",
        "asc",
        this.$data.search || "",
        target.value,
        tabItems[this.currentTab].value ?? undefined,
      );
    },
    handleClear() {
      this.$data.filterBy = null;

      this.doSearch(0, DEFAULT_PAGE_SIZE, "", "asc", this.$data.search || "");
    },
    handleCurrentTab(idx: number) {
      this.$data.currentTab = idx;

      this.$data.filterBy = null;
      this.$data.search = "";

      this.doSearch(
        0,
        DEFAULT_PAGE_SIZE,
        "",
        "asc",
        "",
        undefined,
        tabItems[idx].value ?? undefined,
      );
    },
    async getItemGroups() {
      const url = `${this.config.public.apiUrl}/masters/dictionary/list?filter_by_col=type&filter_by_text=activity type&page_size=99`;

      try {
        const res = await axios.get(url);

        this.$data.groups = res.data.data.map(
          (item: { code: string; name: string }) => ({
            label: item.name,
            value: item.code,
          }),
        );
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    },
  },
});
</script>

<template>
  <div class="bg-neutral-100 pt-6 pb-4 profile-activity">
    <div class="max-w-lg w-100 mx-auto px-4">
      <div class="d-flex flex-row gap-5 mt-4">
        <div class="col-4">
          <ProfileSide />
        </div>
        <div class="col-8 d-flex flex-column gap-2">
          <div class="d-flex flex-row mb-3">
            <TabSlider
              id="activity-slider"
              :current-tab="currentTab"
              :handle-current-tab="handleCurrentTab"
              :labels="['All Activities', 'Project', 'Document']"
              text-color="text-green-light"
              highlight-color="green-primary"
              :font-size="8"
            />
          </div>
          <div class="d-flex flex-row">
            <div class="col-4 gap-2 d-flex flex-row">
              <div class="input-group mb-3 col-6">
                <div class="input-group-prepend">
                  <div class="input-group-text bg-white h-100">
                    <!-- v-if="!timeout && !table.isLoading" -->
                    <Icon name="mynaui:search" filled style="height: auto" />

                    <!-- <span
                      v-else
                      class="spinner-border spinner-border-sm"
                      role="status"
                    ></span> -->
                  </div>
                </div>
                <input
                  type="text"
                  class="form-control form-control-sm border-start-0"
                  placeholder="Search"
                  aria-label="Search"
                  @input="handleSearchInput"
                />
              </div>
              <div class="col-6 w-100">
                <select
                  class="form-select form-select-sm"
                  @change="handleFilterChange"
                  :value="filterBy"
                >
                  <option selected disabled value>Filter by Activity</option>
                  <option
                    v-for="item in groups"
                    :key="`${item.value}`"
                    :value="item.value"
                  >
                    {{ item.label }}
                  </option>
                </select>
              </div>
              <div v-if="search !== '' || filterBy">
                <Icon
                  name="mdi:close-circle"
                  filled
                  style="height: 20px; width: 20px; color: red"
                  class="pointer"
                  @click="handleClear"
                />
              </div>
            </div>
          </div>
          <div class="d-flex flex-row justify-content-between">
            <p class="fs-8 fw-semibold">Activity Details</p>
            <Icon
              name="mdi:dots-horizontal"
              class="rounded-circle darken-hover-light bg-primary-50 pointer"
              filled
              style="height: 28px; width: 28px"
            />
          </div>
          <ClientOnly>
            <vue-table-lite
              :is-loading="table.isLoading"
              :columns="table.columns"
              :rows="table.rows"
              :total="table.totalRecordCount"
              @do-search="doSearch"
              @is-finished="tableLoadingFinish"
            />
          </ClientOnly>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.input-group-prepend .input-group-text {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
</style>

<style lang="scss">
.profile-activity {
  .buttons-pagination {
    margin: 0 15px;
  }

  .buttons-pagination .item {
    margin: 0 2px;
    border: none !important;
    border-radius: 4px;
    background-color: white;
  }

  .next-page__click-button,
  .previous-page__click-button {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 7px;
    background-color: white;
    border-radius: 4px;
    margin: 0 2px !important;
    box-shadow: 0px 4px 5px 0px #00000012;
  }

  .buttons-pagination .item:hover {
    filter: brightness(90%);
  }

  .next-page__click-button:hover,
  .previous-page__click-button:hover {
    filter: brightness(90%);
  }

  .buttons-pagination .item.button.active {
    background-color: #077f68 !important;
  }

  .vtl-paging.vtl-row {
    font-size: 12px;
    padding: 0 1rem;

    .vtl-paging-count-label,
    .vtl-paging-page-label {
      margin-right: 0.25rem;
    }

    .vtl-paging-count-dropdown {
      margin-right: 0.5rem;
    }
  }
}
</style>
