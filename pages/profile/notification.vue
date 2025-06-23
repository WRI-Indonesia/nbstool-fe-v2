<script lang="ts">
import Vue3EasyDataTable from "vue3-easy-data-table";
import type { Header, Item, FilterOption } from "vue3-easy-data-table";

import "vue3-easy-data-table/dist/style.css";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: {
    Vue3EasyDataTable,
  },
  setup() {
    useHead({
      title: "NbS Tool: Profile - Notification",
    });

    const auth = useAuthStore();

    const headers: Header[] = [{ text: "Item", value: "title" }];

    const items: Item[] = [
      {
        id: 1,
        title: "Your CCB Document has been reviewed",
        date: "Saturday 12 December 2023",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget sapien libero.",
        status: "Unread",
      },
      {
        id: 2,
        title: "Your CCB Document has been reviewed",
        date: "Saturday 12 December 2023",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget sapien libero.",
        status: "Read",
      },
      {
        id: 3,
        title: "Your CCB Document has been reviewed",
        date: "Saturday 12 December 2023",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed eget sapien libero.",
        status: "Read",
      },
    ];
    return { headers, items, auth };
  },
  mounted() {
    const router = useRouter();

    if (!this.auth.getData().isLoggedIn) {
      router.push("/project-management");
    }
  },
  data() {
    return {
      search: "" as string,
      timeout: null as NodeJS.Timeout | null,
      currentTab: 0,
    };
  },
  computed: {
    filterOptions(): FilterOption[] {
      return [
        {
          field: "status",
          comparison: "!=",
          criteria:
            this.$data.currentTab === 0
              ? ""
              : this.$data.currentTab === 1
                ? "Read"
                : "Unread",
        },
      ];
    },
  },
  methods: {
    bodyItemClassNameFunction(column: string): string {
      const DEFAULT = "";
      if (column === "name") return `fw-medium ${DEFAULT}`;
      return `${DEFAULT}`;
    },
    headerItemClassNameFunction(): string {
      const DEFAULT = "fw-regular ";
      // if (header.value === "name") return `fw-medium ${DEFAULT}`;
      return `${DEFAULT}`;
    },
    handleSearchInput(e: Event) {
      const target = e.target as HTMLInputElement;

      if (this.$data.timeout) clearTimeout(this.$data.timeout);

      this.$data.timeout = setTimeout(() => {
        this.$data.search = target.value;
        this.$data.timeout = null;
      }, 1000);
    },
  },
});
</script>

<template>
  <div class="bg-neutral-100 pt-6 pb-4 profile-notification">
    <div class="max-w-lg w-100 mx-auto px-4">
      <div class="d-flex flex-row gap-5 mt-4">
        <div class="col-4">
          <ProfileSide />
        </div>
        <div class="col-8 d-flex flex-column gap-2">
          <div class="d-flex flex-row justify-content-between">
            <div class="d-flex flex-row mb-3">
              <TabSlider
                id="activity-slider"
                :current-tab="currentTab"
                :handle-current-tab="
                  (idx: number) => {
                    currentTab = idx;
                  }
                "
                :labels="['All Notification (20)']"
                text-color="text-light-base-second"
                highlight-color="text-light-primary"
                :font-size="8"
              />
            </div>

            <div class="col-5">
              <div class="input-group mb-3">
                <div class="input-group-prepend">
                  <div class="input-group-text bg-white h-100">
                    <Icon
                      v-if="!timeout"
                      name="mynaui:search"
                      filled
                      style="height: auto"
                    />

                    <span
                      v-else
                      class="spinner-border spinner-border-sm"
                      role="status"
                    ></span>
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
            </div>
          </div>

          <Vue3EasyDataTable
            :search-value="search"
            class="ff-inter"
            :headers="headers"
            :items="items"
            :buttons-pagination="true"
            header-class-name="text-center fw-regular"
            table-class-name="text-text-light-base-second"
            :hide-rows-per-page="true"
            :rows-per-page="10"
            :rows-items="[2, 10, 20, 50, 100]"
            :header-item-class-name="headerItemClassNameFunction"
            :body-item-class-name="bodyItemClassNameFunction"
            :filter-options="filterOptions"
          >
            <template #item="elem">
              <ProfileItem :elem="elem" />
            </template>
          </Vue3EasyDataTable>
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
.profile-notification {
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

  .vue3-easy-data-table {
    border: none;
  }

  .vue3-easy-data-table__header {
    display: none;
  }

  .vue3-easy-data-table__body {
    display: flex;
    flex-direction: column;
    gap: 10px;

    tr,
    tr:first-child {
      display: block;
      height: unset;
      background-color: unset;

      td {
        display: block;
        border: none;
        /* border-radius: 20px 20px 0 0; */
        border-radius: 12px;
        border: solid 1px #eaebf0;
        padding: 0;
      }
    }

    tr:last-child td {
      border-bottom: solid 1px #eaebf0;
    }
  }

  .vue3-easy-data-table__main {
    background-color: var(--primary-50) !important;
  }

  .vue3-easy-data-table__footer {
    border: none;
    margin-top: 10px;
    background-color: var(--primary-50);
  }
}
</style>
