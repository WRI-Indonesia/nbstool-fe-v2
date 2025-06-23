<script lang="ts">
export default defineNuxtComponent({
  setup() {
    useHead({
      title: "NbS Tool: Walkthrough",
    });
  },
  data() {
    return {
      currentScreen: "interactiveMap",
    };
  },
  methods: {
    handleScreen(screen: string) {
      window.scrollTo({ behavior: "smooth", top: 0 });
      this.$data.currentScreen = screen;
    },
  },
});
</script>

<template>
  <div class="container-default mx-auto min-vh-100 pt-7">
    <div
      class="shadow rounded-3 row p-1 bg-neutral-100 position-sticky"
      style="top: 100px; z-index: 1000"
    >
      <div class="col-sm-4">
        <button
          class="btn btn-sm w-full rounded-4"
          :class="
            currentScreen === 'interactiveMap'
              ? 'btn-green-darker'
              : 'btn-neutral-100 darken-hover'
          "
          @click="handleScreen('interactiveMap')"
        >
          Interactive Map
        </button>
      </div>
      <div class="col-sm-4">
        <button
          class="btn btn-sm w-full rounded-4"
          :class="
            currentScreen === 'dataAnalyzer'
              ? 'btn-green-darker'
              : 'btn-neutral-100 darken-hover'
          "
          @click="handleScreen('dataAnalyzer')"
        >
          Data Analyzer
        </button>
      </div>
      <div class="col-sm-4">
        <button
          class="btn btn-sm w-full rounded-4"
          :class="
            currentScreen === 'projectManagement'
              ? 'btn-green-darker'
              : 'btn-neutral-100 darken-hover'
          "
          @click="handleScreen('projectManagement')"
        >
          Project Management
        </button>
      </div>
    </div>

    <!-- INTERACTIVE MAP -->
    <section :class="currentScreen === 'interactiveMap' ? 'py-5' : 'd-none'">
      <h5 class="text-center mb-4">Interactive Map</h5>
      <NuxtImg
        loading="lazy"
        src="/assets/images/walkthrough/1.webp"
        class="w-100 mb-3"
      />
      <p class="fs-9 text-center mb-5 text-neutral-700">
        Interactive Map is a feature within the NbS Tool that enables users to
        analyze spatial layer information and export the selected map layer with
        activated spatial information
      </p>
      <div class="row mb-5">
        <div class="col-md-6 all-center">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/1.1a.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6">
          <h6 class="mb-2">Spatial Layer Filter</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            This feature will assist users when they need to retrieve specific
            spatial information related to triple-benefit data. Users can
            explore this feature through the left panel of the interface.
          </p>
          <h6 class="mb-2 fs-8">Activate the layer list</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            The layer filter categories consist of Site Information, Nature,
            People, and Climate. When users select layer spatial category, it
            will show the list of specific data spatial types. Click toogle
            button on the left side To enable the filter and click the 'i'
            button on the right side to get layer information and references.
          </p>
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/1.1b.webp"
            class="w-100"
          />
        </div>
      </div>
      <div class="row mb-5">
        <div class="col-md-6 all-center">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/1.2.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Legend Control</h6>
          <p class="fs-9 mb-2 text-neutral-700">
            Users can arrange the order, view, and close active layers as well
            as change the transparency of information related to active layers
          </p>
          <div class="d-flex gap-3 fs-9 align-items-center mb-2">
            <svg
              width="25"
              height="24"
              viewBox="0 0 25 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="9.33563" cy="7.04413" r="1.60712" fill="#1A202C" />
              <circle cx="9.33563" cy="12.4011" r="1.60712" fill="#1A202C" />
              <circle cx="9.33563" cy="17.7585" r="1.60712" fill="#1A202C" />
              <circle cx="14.6931" cy="7.04413" r="1.60712" fill="#1A202C" />
              <circle cx="14.6931" cy="12.4011" r="1.60712" fill="#1A202C" />
              <circle cx="14.6931" cy="17.7585" r="1.60712" fill="#1A202C" />
            </svg>
            <div>Drag and drop to re-arrange the order position</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="27"
              viewBox="0 0 25 27"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="mb-1"
            >
              <rect
                x="0.513672"
                y="0.900879"
                width="24"
                height="25.1566"
                fill="url(#pattern0_8949_47486)"
              />
              <defs>
                <pattern
                  id="pattern0_8949_47486"
                  patternContentUnits="objectBoundingBox"
                  width="1"
                  height="1"
                >
                  <use
                    xlink:href="#image0_8949_47486"
                    transform="scale(0.0120482 0.0114943)"
                  />
                </pattern>
                <image
                  id="image0_8949_47486"
                  width="83"
                  height="87"
                  xlink:href="data:image/png;base64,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"
                />
              </defs>
            </svg>
            <div>Opacity</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="mb-1"
            >
              <rect
                x="0.513672"
                y="0.0576172"
                width="24"
                height="24.5333"
                fill="url(#pattern0_8737_38596)"
              />
              <defs>
                <pattern
                  id="pattern0_8737_38596"
                  patternContentUnits="objectBoundingBox"
                  width="1"
                  height="1"
                >
                  <use
                    xlink:href="#image0_8737_38596"
                    transform="scale(0.0111111 0.0108696)"
                  />
                </pattern>
                <image
                  id="image0_8737_38596"
                  width="90"
                  height="92"
                  xlink:href="data:image/png;base64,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"
                />
              </defs>
            </svg>
            <div>Information</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="24"
              viewBox="0 0 25 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              class="mb-1"
            >
              <rect
                x="0.513672"
                y="0.59082"
                width="24"
                height="23"
                fill="url(#pattern0_8737_38595)"
              />
              <defs>
                <pattern
                  id="pattern0_8737_38595"
                  patternContentUnits="objectBoundingBox"
                  width="1"
                  height="1"
                >
                  <use
                    xlink:href="#image0_8737_38595"
                    transform="scale(0.0104167 0.0108696)"
                  />
                </pattern>
                <image
                  id="image0_8737_38595"
                  width="96"
                  height="92"
                  xlink:href="data:image/png;base64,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"
                />
              </defs>
            </svg>
            <div>Remove</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center">
            <div
              class="rounded-pill fs-9 px-2 py-1 bg-green-primary text-white"
            >
              Export as image
            </div>
            <div>Export the map with selected layer</div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="col-md-6">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/1.3.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Map Controller</h6>
          <p class="fs-9 mb-2 text-neutral-700">
            Users can search for specific locations or areas using the search
            menu, get the latest location, zoom in and out, and access the help
            menu as well.
          </p>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.724515"
                y="0.911527"
                width="25"
                height="25"
                rx="13.7892"
                fill="#399986"
              />
              <rect
                x="0.724515"
                y="0.911527"
                width="25"
                height="25"
                rx="13.7892"
                stroke="#A0ABC0"
                stroke-width="0.421687"
              />
              <rect
                x="4.51367"
                y="4.70068"
                width="18"
                height="18"
                rx="10"
                fill="#03332A"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M19.3151 19.9519C19.4653 19.9519 19.6096 19.9005 19.7251 19.7862H19.7194C19.9446 19.5635 19.9446 19.2037 19.7194 18.981L17.1783 16.4682C17.7905 15.6915 18.1543 14.7263 18.1543 13.6698C18.1543 11.1513 16.081 9.10107 13.5342 9.10107C10.9873 9.10107 8.91406 11.1513 8.91406 13.6698C8.91406 16.1883 10.9873 18.2386 13.5342 18.2386C14.6026 18.2386 15.5786 17.8731 16.364 17.2734L18.9051 19.7862C19.0206 19.8947 19.1649 19.9519 19.3151 19.9519ZM17.1439 13.7726C17.1439 15.6869 15.5744 17.2388 13.6383 17.2388C11.7022 17.2388 10.1326 15.6869 10.1326 13.7726C10.1326 11.8582 11.7022 10.3063 13.6383 10.3063C15.5744 10.3063 17.1439 11.8582 17.1439 13.7726Z"
                fill="#F0FFF3"
              />
            </svg>
            <div>Search Specific Location</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                fill="#04473A"
              />
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                stroke="#94918F"
                stroke-width="0.571429"
              />
              <path
                d="M12.513 18.9591C12.3511 18.9591 12.2153 18.9044 12.1056 18.7951C11.9959 18.6858 11.9412 18.55 11.9416 18.3877V17.8163C10.7511 17.6829 9.72957 17.1902 8.877 16.338C8.02443 15.4858 7.53167 14.4643 7.39872 13.2734H6.82729C6.66538 13.2734 6.52976 13.2185 6.42043 13.1088C6.3111 12.9991 6.25624 12.8635 6.25586 12.702C6.25586 12.5401 6.31072 12.4043 6.42043 12.2945C6.53015 12.1848 6.66576 12.1302 6.82729 12.1305H7.39872C7.53205 10.9401 8.025 9.91854 8.87757 9.06597C9.73015 8.2134 10.7515 7.72063 11.9416 7.58768V7.01625C11.9416 6.85435 11.9964 6.71873 12.1061 6.6094C12.2159 6.50006 12.3515 6.44521 12.513 6.44482C12.6749 6.44482 12.8107 6.49968 12.9204 6.6094C13.0301 6.71911 13.0848 6.85473 13.0844 7.01625V7.58768C14.2749 7.72101 15.2964 8.21397 16.149 9.06654C17.0016 9.91911 17.4943 10.9404 17.6273 12.1305H18.1987C18.3606 12.1305 18.4964 12.1854 18.6061 12.2951C18.7159 12.4048 18.7705 12.5404 18.7701 12.702C18.7701 12.8639 18.7155 12.9997 18.6061 13.1094C18.4968 13.2191 18.361 13.2738 18.1987 13.2734H17.6273C17.494 14.4639 17.0012 15.4854 16.149 16.338C15.2968 17.1905 14.2753 17.6833 13.0844 17.8163V18.3877C13.0844 18.5496 13.0296 18.6854 12.9199 18.7951C12.8101 18.9048 12.6745 18.9595 12.513 18.9591ZM12.513 16.702C13.6178 16.702 14.5606 16.3115 15.3416 15.5305C16.1225 14.7496 16.513 13.8067 16.513 12.702C16.513 11.5972 16.1225 10.6543 15.3416 9.8734C14.5606 9.09244 13.6178 8.70197 12.513 8.70197C11.4082 8.70197 10.4654 9.09244 9.68443 9.8734C8.90348 10.6543 8.513 11.5972 8.513 12.702C8.513 13.8067 8.90348 14.7496 9.68443 15.5305C10.4654 16.3115 11.4082 16.702 12.513 16.702ZM12.513 14.9877C11.8844 14.9877 11.3463 14.7639 10.8987 14.3163C10.4511 13.8686 10.2273 13.3305 10.2273 12.702C10.2273 12.0734 10.4511 11.5353 10.8987 11.0877C11.3463 10.6401 11.8844 10.4163 12.513 10.4163C13.1416 10.4163 13.6797 10.6401 14.1273 11.0877C14.5749 11.5353 14.7987 12.0734 14.7987 12.702C14.7987 13.3305 14.5749 13.8686 14.1273 14.3163C13.6797 14.7639 13.1416 14.9877 12.513 14.9877Z"
                fill="white"
              />
            </svg>
            <div>Go to your current location</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                fill="#04473A"
              />
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                stroke="#94918F"
                stroke-width="0.571429"
              />
              <path
                d="M15.9594 15.3404L18.4068 17.7872L17.5983 18.5958L15.1514 16.1484C14.241 16.8782 13.1085 17.2752 11.9417 17.2735C9.10283 17.2735 6.79883 14.9695 6.79883 12.1307C6.79883 9.29179 9.10283 6.98779 11.9417 6.98779C14.7805 6.98779 17.0845 9.29179 17.0845 12.1307C17.0862 13.2975 16.6892 14.4299 15.9594 15.3404ZM14.8131 14.9164C15.5383 14.1706 15.9433 13.1709 15.9417 12.1307C15.9417 9.92036 14.1514 8.13065 11.9417 8.13065C9.7314 8.13065 7.94169 9.92036 7.94169 12.1307C7.94169 14.3404 9.7314 16.1307 11.9417 16.1307C12.9819 16.1323 13.9816 15.7273 14.7274 15.0021L14.8131 14.9164ZM11.3703 11.5592V9.84494H12.5131V11.5592H14.2274V12.7021H12.5131V14.4164H11.3703V12.7021H9.65597V11.5592H11.3703Z"
                fill="white"
              />
            </svg>
            <div>Zoom in map (or mouse scroll up)</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                fill="#04473A"
              />
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                stroke="#94918F"
                stroke-width="0.571429"
              />
              <path
                d="M15.9594 15.3404L18.4068 17.7872L17.5983 18.5958L15.1514 16.1484C14.241 16.8782 13.1085 17.2752 11.9417 17.2735C9.10283 17.2735 6.79883 14.9695 6.79883 12.1307C6.79883 9.29179 9.10283 6.98779 11.9417 6.98779C14.7805 6.98779 17.0845 9.29179 17.0845 12.1307C17.0862 13.2975 16.6892 14.4299 15.9594 15.3404ZM14.8131 14.9164C15.5383 14.1706 15.9433 13.1709 15.9417 12.1307C15.9417 9.92036 14.1514 8.13065 11.9417 8.13065C9.7314 8.13065 7.94169 9.92036 7.94169 12.1307C7.94169 14.3404 9.7314 16.1307 11.9417 16.1307C12.9819 16.1323 13.9816 15.7273 14.7274 15.0021L14.8131 14.9164ZM9.65597 11.5592H14.2274V12.7021H9.65597V11.5592Z"
                fill="white"
              />
            </svg>
            <div>Zoom out map (or mouse scroll down)</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_8737_38395)">
                <rect
                  x="0.513672"
                  y="4.70068"
                  width="24"
                  height="16"
                  rx="2.28571"
                  fill="white"
                />
                <path
                  d="M-33.6212 11.7407C-33.7652 11.4634 -33.9652 11.2554 -34.2212 11.1167C-34.4772 10.9727 -34.7732 10.9007 -35.1092 10.9007C-35.4772 10.9007 -35.8052 10.9834 -36.0932 11.1487C-36.3812 11.314 -36.6079 11.5487 -36.7732 11.8527C-36.9332 12.1567 -37.0132 12.5087 -37.0132 12.9087C-37.0132 13.3087 -36.9332 13.6634 -36.7732 13.9727C-36.6079 14.2767 -36.3812 14.5114 -36.0932 14.6767C-35.8052 14.842 -35.4772 14.9247 -35.1092 14.9247C-34.6132 14.9247 -34.2106 14.786 -33.9012 14.5087C-33.5919 14.2314 -33.4026 13.8554 -33.3332 13.3807H-35.4212V12.6527H-32.3572V13.3647C-32.4159 13.7967 -32.5706 14.194 -32.8212 14.5567C-33.0666 14.9194 -33.3892 15.21 -33.7892 15.4287C-34.1839 15.642 -34.6239 15.7487 -35.1092 15.7487C-35.6319 15.7487 -36.1092 15.6287 -36.5412 15.3887C-36.9732 15.1434 -37.3172 14.8047 -37.5732 14.3727C-37.8239 13.9407 -37.9492 13.4527 -37.9492 12.9087C-37.9492 12.3647 -37.8239 11.8767 -37.5732 11.4447C-37.3172 11.0127 -36.9732 10.6767 -36.5412 10.4367C-36.1039 10.1914 -35.6266 10.0687 -35.1092 10.0687C-34.5172 10.0687 -33.9919 10.2154 -33.5332 10.5087C-33.0692 10.7967 -32.7332 11.2074 -32.5252 11.7407H-33.6212ZM-29.7857 15.7727C-30.2017 15.7727 -30.5777 15.6794 -30.9137 15.4927C-31.2497 15.3007 -31.5137 15.034 -31.7057 14.6927C-31.8977 14.346 -31.9937 13.946 -31.9937 13.4927C-31.9937 13.0447 -31.8951 12.6474 -31.6977 12.3007C-31.5004 11.954 -31.2311 11.6874 -30.8897 11.5007C-30.5484 11.314 -30.1671 11.2207 -29.7457 11.2207C-29.3244 11.2207 -28.9431 11.314 -28.6017 11.5007C-28.2604 11.6874 -27.9911 11.954 -27.7937 12.3007C-27.5964 12.6474 -27.4977 13.0447 -27.4977 13.4927C-27.4977 13.9407 -27.5991 14.338 -27.8017 14.6847C-28.0044 15.0314 -28.2817 15.3007 -28.6337 15.4927C-28.9804 15.6794 -29.3644 15.7727 -29.7857 15.7727ZM-29.7857 14.9807C-29.5511 14.9807 -29.3324 14.9247 -29.1297 14.8127C-28.9217 14.7007 -28.7537 14.5327 -28.6257 14.3087C-28.4977 14.0847 -28.4337 13.8127 -28.4337 13.4927C-28.4337 13.1727 -28.4951 12.9034 -28.6177 12.6847C-28.7404 12.4607 -28.9031 12.2927 -29.1057 12.1807C-29.3084 12.0687 -29.5271 12.0127 -29.7617 12.0127C-29.9964 12.0127 -30.2151 12.0687 -30.4177 12.1807C-30.6151 12.2927 -30.7724 12.4607 -30.8897 12.6847C-31.0071 12.9034 -31.0657 13.1727 -31.0657 13.4927C-31.0657 13.9674 -30.9457 14.3354 -30.7057 14.5967C-30.4604 14.8527 -30.1537 14.9807 -29.7857 14.9807ZM-23.934 12.0367V14.4767C-23.934 14.642 -23.8967 14.762 -23.822 14.8367C-23.742 14.906 -23.6087 14.9407 -23.422 14.9407H-22.862V15.7007H-23.582C-23.9927 15.7007 -24.3074 15.6047 -24.526 15.4127C-24.7447 15.2207 -24.854 14.9087 -24.854 14.4767V12.0367H-25.374V11.2927H-24.854V10.1967H-23.934V11.2927H-22.862V12.0367H-23.934ZM-20.3495 15.7727C-20.7655 15.7727 -21.1415 15.6794 -21.4775 15.4927C-21.8135 15.3007 -22.0775 15.034 -22.2695 14.6927C-22.4615 14.346 -22.5575 13.946 -22.5575 13.4927C-22.5575 13.0447 -22.4588 12.6474 -22.2615 12.3007C-22.0641 11.954 -21.7948 11.6874 -21.4535 11.5007C-21.1121 11.314 -20.7308 11.2207 -20.3095 11.2207C-19.8881 11.2207 -19.5068 11.314 -19.1655 11.5007C-18.8241 11.6874 -18.5548 11.954 -18.3575 12.3007C-18.1601 12.6474 -18.0615 13.0447 -18.0615 13.4927C-18.0615 13.9407 -18.1628 14.338 -18.3655 14.6847C-18.5681 15.0314 -18.8455 15.3007 -19.1975 15.4927C-19.5441 15.6794 -19.9281 15.7727 -20.3495 15.7727ZM-20.3495 14.9807C-20.1148 14.9807 -19.8961 14.9247 -19.6935 14.8127C-19.4855 14.7007 -19.3175 14.5327 -19.1895 14.3087C-19.0615 14.0847 -18.9975 13.8127 -18.9975 13.4927C-18.9975 13.1727 -19.0588 12.9034 -19.1815 12.6847C-19.3041 12.4607 -19.4668 12.2927 -19.6695 12.1807C-19.8721 12.0687 -20.0908 12.0127 -20.3255 12.0127C-20.5601 12.0127 -20.7788 12.0687 -20.9815 12.1807C-21.1788 12.2927 -21.3361 12.4607 -21.4535 12.6847C-21.5708 12.9034 -21.6295 13.1727 -21.6295 13.4927C-21.6295 13.9674 -21.5095 14.3354 -21.2695 14.5967C-21.0241 14.8527 -20.7175 14.9807 -20.3495 14.9807ZM-11.5938 11.2927L-14.2978 17.7727H-15.2418L-14.3458 15.6287L-16.0818 11.2927H-15.0658L-13.8258 14.6527L-12.5378 11.2927H-11.5938ZM-9.23354 15.7727C-9.64954 15.7727 -10.0255 15.6794 -10.3615 15.4927C-10.6975 15.3007 -10.9615 15.034 -11.1535 14.6927C-11.3455 14.346 -11.4415 13.946 -11.4415 13.4927C-11.4415 13.0447 -11.3429 12.6474 -11.1455 12.3007C-10.9482 11.954 -10.6789 11.6874 -10.3375 11.5007C-9.99621 11.314 -9.61488 11.2207 -9.19354 11.2207C-8.77221 11.2207 -8.39088 11.314 -8.04954 11.5007C-7.70821 11.6874 -7.43888 11.954 -7.24154 12.3007C-7.04421 12.6474 -6.94554 13.0447 -6.94554 13.4927C-6.94554 13.9407 -7.04688 14.338 -7.24954 14.6847C-7.45221 15.0314 -7.72954 15.3007 -8.08154 15.4927C-8.42821 15.6794 -8.81221 15.7727 -9.23354 15.7727ZM-9.23354 14.9807C-8.99888 14.9807 -8.78021 14.9247 -8.57754 14.8127C-8.36954 14.7007 -8.20154 14.5327 -8.07354 14.3087C-7.94554 14.0847 -7.88154 13.8127 -7.88154 13.4927C-7.88154 13.1727 -7.94288 12.9034 -8.06554 12.6847C-8.18821 12.4607 -8.35088 12.2927 -8.55354 12.1807C-8.75621 12.0687 -8.97488 12.0127 -9.20954 12.0127C-9.44421 12.0127 -9.66288 12.0687 -9.86554 12.1807C-10.0629 12.2927 -10.2202 12.4607 -10.3375 12.6847C-10.4549 12.9034 -10.5135 13.1727 -10.5135 13.4927C-10.5135 13.9674 -10.3935 14.3354 -10.1535 14.5967C-9.90821 14.8527 -9.60154 14.9807 -9.23354 14.9807ZM-2.29198 11.2927V15.7007H-3.20398V15.1807C-3.34798 15.362 -3.53731 15.506 -3.77198 15.6127C-4.00131 15.714 -4.24665 15.7647 -4.50798 15.7647C-4.85465 15.7647 -5.16665 15.6927 -5.44398 15.5487C-5.71598 15.4047 -5.93198 15.1914 -6.09198 14.9087C-6.24665 14.626 -6.32398 14.2847 -6.32398 13.8847V11.2927H-5.41998V13.7487C-5.41998 14.1434 -5.32131 14.4474 -5.12398 14.6607C-4.92665 14.8687 -4.65731 14.9727 -4.31598 14.9727C-3.97465 14.9727 -3.70531 14.8687 -3.50798 14.6607C-3.30531 14.4474 -3.20398 14.1434 -3.20398 13.7487V11.2927H-2.29198ZM-0.416669 11.9327C-0.283336 11.7087 -0.107336 11.5354 0.111331 11.4127C0.335331 11.2847 0.599331 11.2207 0.903331 11.2207V12.1647H0.671331C0.313998 12.1647 0.0419977 12.2554 -0.144669 12.4367C-0.326002 12.618 -0.416669 12.9327 -0.416669 13.3807V15.7007H-1.32867V11.2927H-0.416669V11.9327ZM3.03577 13.4927C3.03577 13.0394 3.12644 12.642 3.30777 12.3007C3.49444 11.954 3.75044 11.6874 4.07577 11.5007C4.4011 11.314 4.77444 11.2207 5.19577 11.2207C5.7291 11.2207 6.1691 11.3487 6.51577 11.6047C6.86777 11.8554 7.1051 12.2154 7.22777 12.6847H6.24377C6.16377 12.466 6.03577 12.2954 5.85977 12.1727C5.68377 12.05 5.46244 11.9887 5.19577 11.9887C4.82244 11.9887 4.52377 12.122 4.29977 12.3887C4.0811 12.65 3.97177 13.018 3.97177 13.4927C3.97177 13.9674 4.0811 14.338 4.29977 14.6047C4.52377 14.8714 4.82244 15.0047 5.19577 15.0047C5.72377 15.0047 6.0731 14.7727 6.24377 14.3087H7.22777C7.09977 14.7567 6.85977 15.114 6.50777 15.3807C6.15577 15.642 5.71844 15.7727 5.19577 15.7727C4.77444 15.7727 4.4011 15.6794 4.07577 15.4927C3.75044 15.3007 3.49444 15.034 3.30777 14.6927C3.12644 14.346 3.03577 13.946 3.03577 13.4927ZM11.8886 11.2927V15.7007H10.9766V15.1807C10.8326 15.362 10.6433 15.506 10.4086 15.6127C10.1793 15.714 9.93398 15.7647 9.67264 15.7647C9.32598 15.7647 9.01398 15.6927 8.73664 15.5487C8.46464 15.4047 8.24864 15.1914 8.08864 14.9087C7.93398 14.626 7.85664 14.2847 7.85664 13.8847V11.2927H8.76064V13.7487C8.76064 14.1434 8.85931 14.4474 9.05664 14.6607C9.25398 14.8687 9.52331 14.9727 9.86464 14.9727C10.206 14.9727 10.4753 14.8687 10.6726 14.6607C10.8753 14.4474 10.9766 14.1434 10.9766 13.7487V11.2927H11.8886ZM13.764 11.9327C13.8973 11.7087 14.0733 11.5354 14.292 11.4127C14.516 11.2847 14.78 11.2207 15.084 11.2207V12.1647H14.852C14.4946 12.1647 14.2226 12.2554 14.036 12.4367C13.8546 12.618 13.764 12.9327 13.764 13.3807V15.7007H12.852V11.2927H13.764V11.9327ZM16.5943 11.9327C16.7276 11.7087 16.9036 11.5354 17.1223 11.4127C17.3463 11.2847 17.6103 11.2207 17.9143 11.2207V12.1647H17.6823C17.3249 12.1647 17.0529 12.2554 16.8663 12.4367C16.6849 12.618 16.5943 12.9327 16.5943 13.3807V15.7007H15.6823V11.2927H16.5943V11.9327ZM22.5526 13.3887C22.5526 13.554 22.5419 13.7034 22.5206 13.8367H19.1526C19.1792 14.1887 19.3099 14.4714 19.5446 14.6847C19.7792 14.898 20.0672 15.0047 20.4086 15.0047C20.8992 15.0047 21.2459 14.7994 21.4486 14.3887H22.4326C22.2992 14.794 22.0566 15.1274 21.7046 15.3887C21.3579 15.6447 20.9259 15.7727 20.4086 15.7727C19.9872 15.7727 19.6086 15.6794 19.2726 15.4927C18.9419 15.3007 18.6806 15.034 18.4886 14.6927C18.3019 14.346 18.2086 13.946 18.2086 13.4927C18.2086 13.0394 18.2992 12.642 18.4806 12.3007C18.6672 11.954 18.9259 11.6874 19.2566 11.5007C19.5926 11.314 19.9766 11.2207 20.4086 11.2207C20.8246 11.2207 21.1952 11.3114 21.5206 11.4927C21.8459 11.674 22.0992 11.93 22.2806 12.2607C22.4619 12.586 22.5526 12.962 22.5526 13.3887ZM21.6006 13.1007C21.5952 12.7647 21.4752 12.4954 21.2406 12.2927C21.0059 12.09 20.7152 11.9887 20.3686 11.9887C20.0539 11.9887 19.7846 12.09 19.5606 12.2927C19.3366 12.49 19.2032 12.7594 19.1606 13.1007H21.6006ZM25.4341 11.2207C25.7807 11.2207 26.0901 11.2927 26.3621 11.4367C26.6394 11.5807 26.8554 11.794 27.0101 12.0767C27.1647 12.3594 27.2421 12.7007 27.2421 13.1007V15.7007H26.3381V13.2367C26.3381 12.842 26.2394 12.5407 26.0421 12.3327C25.8447 12.1194 25.5754 12.0127 25.2341 12.0127C24.8927 12.0127 24.6207 12.1194 24.4181 12.3327C24.2207 12.5407 24.1221 12.842 24.1221 13.2367V15.7007H23.2101V11.2927H24.1221V11.7967C24.2714 11.6154 24.4607 11.474 24.6901 11.3727C24.9247 11.2714 25.1727 11.2207 25.4341 11.2207ZM29.2294 12.0367V14.4767C29.2294 14.642 29.2667 14.762 29.3414 14.8367C29.4214 14.906 29.5547 14.9407 29.7414 14.9407H30.3014V15.7007H29.5814C29.1707 15.7007 28.8561 15.6047 28.6374 15.4127C28.4187 15.2207 28.3094 14.9087 28.3094 14.4767V12.0367H27.7894V11.2927H28.3094V10.1967H29.2294V11.2927H30.3014V12.0367H29.2294ZM33.6521 9.78068V15.7007H32.7401V9.78068H33.6521ZM36.5215 15.7727C36.1055 15.7727 35.7295 15.6794 35.3935 15.4927C35.0575 15.3007 34.7935 15.034 34.6015 14.6927C34.4095 14.346 34.3135 13.946 34.3135 13.4927C34.3135 13.0447 34.4121 12.6474 34.6095 12.3007C34.8068 11.954 35.0761 11.6874 35.4175 11.5007C35.7588 11.314 36.1401 11.2207 36.5615 11.2207C36.9828 11.2207 37.3641 11.314 37.7055 11.5007C38.0468 11.6874 38.3161 11.954 38.5135 12.3007C38.7108 12.6474 38.8095 13.0447 38.8095 13.4927C38.8095 13.9407 38.7081 14.338 38.5055 14.6847C38.3028 15.0314 38.0255 15.3007 37.6735 15.4927C37.3268 15.6794 36.9428 15.7727 36.5215 15.7727ZM36.5215 14.9807C36.7561 14.9807 36.9748 14.9247 37.1775 14.8127C37.3855 14.7007 37.5535 14.5327 37.6815 14.3087C37.8095 14.0847 37.8735 13.8127 37.8735 13.4927C37.8735 13.1727 37.8121 12.9034 37.6895 12.6847C37.5668 12.4607 37.4041 12.2927 37.2015 12.1807C36.9988 12.0687 36.7801 12.0127 36.5455 12.0127C36.3108 12.0127 36.0921 12.0687 35.8895 12.1807C35.6921 12.2927 35.5348 12.4607 35.4175 12.6847C35.3001 12.9034 35.2415 13.1727 35.2415 13.4927C35.2415 13.9674 35.3615 14.3354 35.6015 14.5967C35.8468 14.8527 36.1535 14.9807 36.5215 14.9807ZM39.167 13.4927C39.167 13.0394 39.2577 12.642 39.439 12.3007C39.6257 11.954 39.8817 11.6874 40.207 11.5007C40.5324 11.314 40.9057 11.2207 41.327 11.2207C41.8604 11.2207 42.3004 11.3487 42.647 11.6047C42.999 11.8554 43.2364 12.2154 43.359 12.6847H42.375C42.295 12.466 42.167 12.2954 41.991 12.1727C41.815 12.05 41.5937 11.9887 41.327 11.9887C40.9537 11.9887 40.655 12.122 40.431 12.3887C40.2124 12.65 40.103 13.018 40.103 13.4927C40.103 13.9674 40.2124 14.338 40.431 14.6047C40.655 14.8714 40.9537 15.0047 41.327 15.0047C41.855 15.0047 42.2044 14.7727 42.375 14.3087H43.359C43.231 14.7567 42.991 15.114 42.639 15.3807C42.287 15.642 41.8497 15.7727 41.327 15.7727C40.9057 15.7727 40.5324 15.6794 40.207 15.4927C39.8817 15.3007 39.6257 15.034 39.439 14.6927C39.2577 14.346 39.167 13.946 39.167 13.4927ZM43.7239 13.4767C43.7239 13.034 43.8146 12.642 43.9959 12.3007C44.1826 11.9594 44.4332 11.6954 44.7479 11.5087C45.0679 11.3167 45.4199 11.2207 45.8039 11.2207C46.1506 11.2207 46.4519 11.29 46.7079 11.4287C46.9692 11.562 47.1772 11.73 47.3319 11.9327V11.2927H48.2519V15.7007H47.3319V15.0447C47.1772 15.2527 46.9666 15.426 46.6999 15.5647C46.4332 15.7034 46.1292 15.7727 45.7879 15.7727C45.4092 15.7727 45.0626 15.6767 44.7479 15.4847C44.4332 15.2874 44.1826 15.0154 43.9959 14.6687C43.8146 14.3167 43.7239 13.9194 43.7239 13.4767ZM47.3319 13.4927C47.3319 13.1887 47.2679 12.9247 47.1399 12.7007C47.0172 12.4767 46.8546 12.306 46.6519 12.1887C46.4492 12.0714 46.2306 12.0127 45.9959 12.0127C45.7612 12.0127 45.5426 12.0714 45.3399 12.1887C45.1372 12.3007 44.9719 12.4687 44.8439 12.6927C44.7212 12.9114 44.6599 13.1727 44.6599 13.4767C44.6599 13.7807 44.7212 14.0474 44.8439 14.2767C44.9719 14.506 45.1372 14.682 45.3399 14.8047C45.5479 14.922 45.7666 14.9807 45.9959 14.9807C46.2306 14.9807 46.4492 14.922 46.6519 14.8047C46.8546 14.6874 47.0172 14.5167 47.1399 14.2927C47.2679 14.0634 47.3319 13.7967 47.3319 13.4927ZM50.2738 12.0367V14.4767C50.2738 14.642 50.3111 14.762 50.3858 14.8367C50.4658 14.906 50.5991 14.9407 50.7858 14.9407H51.3458V15.7007H50.6258C50.2151 15.7007 49.9004 15.6047 49.6818 15.4127C49.4631 15.2207 49.3538 14.9087 49.3538 14.4767V12.0367H48.8338V11.2927H49.3538V10.1967H50.2738V11.2927H51.3458V12.0367H50.2738ZM52.4103 10.7087C52.245 10.7087 52.1063 10.6527 51.9943 10.5407C51.8823 10.4287 51.8263 10.29 51.8263 10.1247C51.8263 9.95935 51.8823 9.82068 51.9943 9.70868C52.1063 9.59668 52.245 9.54068 52.4103 9.54068C52.5703 9.54068 52.7063 9.59668 52.8183 9.70868C52.9303 9.82068 52.9863 9.95935 52.9863 10.1247C52.9863 10.29 52.9303 10.4287 52.8183 10.5407C52.7063 10.6527 52.5703 10.7087 52.4103 10.7087ZM52.8583 11.2927V15.7007H51.9463V11.2927H52.8583ZM55.7277 15.7727C55.3117 15.7727 54.9357 15.6794 54.5997 15.4927C54.2637 15.3007 53.9997 15.034 53.8077 14.6927C53.6157 14.346 53.5197 13.946 53.5197 13.4927C53.5197 13.0447 53.6184 12.6474 53.8157 12.3007C54.013 11.954 54.2824 11.6874 54.6237 11.5007C54.965 11.314 55.3464 11.2207 55.7677 11.2207C56.189 11.2207 56.5704 11.314 56.9117 11.5007C57.253 11.6874 57.5224 11.954 57.7197 12.3007C57.917 12.6474 58.0157 13.0447 58.0157 13.4927C58.0157 13.9407 57.9144 14.338 57.7117 14.6847C57.509 15.0314 57.2317 15.3007 56.8797 15.4927C56.533 15.6794 56.149 15.7727 55.7277 15.7727ZM55.7277 14.9807C55.9624 14.9807 56.181 14.9247 56.3837 14.8127C56.5917 14.7007 56.7597 14.5327 56.8877 14.3087C57.0157 14.0847 57.0797 13.8127 57.0797 13.4927C57.0797 13.1727 57.0184 12.9034 56.8957 12.6847C56.773 12.4607 56.6104 12.2927 56.4077 12.1807C56.205 12.0687 55.9864 12.0127 55.7517 12.0127C55.517 12.0127 55.2984 12.0687 55.0957 12.1807C54.8984 12.2927 54.741 12.4607 54.6237 12.6847C54.5064 12.9034 54.4477 13.1727 54.4477 13.4927C54.4477 13.9674 54.5677 14.3354 54.8077 14.5967C55.053 14.8527 55.3597 14.9807 55.7277 14.9807ZM60.9013 11.2207C61.2479 11.2207 61.5573 11.2927 61.8293 11.4367C62.1066 11.5807 62.3226 11.794 62.4773 12.0767C62.6319 12.3594 62.7093 12.7007 62.7093 13.1007V15.7007H61.8053V13.2367C61.8053 12.842 61.7066 12.5407 61.5093 12.3327C61.3119 12.1194 61.0426 12.0127 60.7013 12.0127C60.3599 12.0127 60.0879 12.1194 59.8853 12.3327C59.6879 12.5407 59.5893 12.842 59.5893 13.2367V15.7007H58.6773V11.2927H59.5893V11.7967C59.7386 11.6154 59.9279 11.474 60.1573 11.3727C60.3919 11.2714 60.6399 11.2207 60.9013 11.2207Z"
                  fill="#4A5468"
                />
              </g>
              <rect
                x="0.879386"
                y="5.0664"
                width="23.2686"
                height="15.2686"
                rx="1.92"
                stroke="#1A202C"
                stroke-width="0.731429"
              />
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                fill="#04473A"
              />
              <rect
                x="0.799386"
                y="0.986398"
                width="23.4286"
                height="23.4286"
                rx="6.57143"
                stroke="#94918F"
                stroke-width="0.571429"
              />
              <path
                d="M12.6369 6.98633C13.7248 6.98633 14.5941 7.28499 15.2448 7.88231C15.9061 8.47963 16.2367 9.29561 16.2367 10.3303C16.2367 11.4076 15.8954 12.2182 15.2128 12.7622C14.5301 13.3062 13.6235 13.5782 12.4929 13.5782L12.4289 14.8421H10.8449L10.7649 12.3302H11.2929C12.3275 12.3302 13.1168 12.1915 13.6608 11.9142C14.2155 11.6369 14.4928 11.1089 14.4928 10.3303C14.4928 9.76493 14.3275 9.32228 13.9968 9.00228C13.6768 8.68229 13.2288 8.52229 12.6529 8.52229C12.0769 8.52229 11.6236 8.67696 11.2929 8.98628C10.9622 9.29561 10.7969 9.7276 10.7969 10.2823H9.08496C9.08496 9.64227 9.22896 9.07161 9.51695 8.57029C9.80494 8.06897 10.2156 7.67965 10.7489 7.40232C11.2929 7.12499 11.9222 6.98633 12.6369 6.98633ZM11.6129 18.3781C11.2822 18.3781 11.0049 18.2661 10.7809 18.0421C10.5569 17.8181 10.4449 17.5408 10.4449 17.2101C10.4449 16.8794 10.5569 16.6021 10.7809 16.3781C11.0049 16.1541 11.2822 16.0421 11.6129 16.0421C11.9329 16.0421 12.2049 16.1541 12.4289 16.3781C12.6529 16.6021 12.7649 16.8794 12.7649 17.2101C12.7649 17.5408 12.6529 17.8181 12.4289 18.0421C12.2049 18.2661 11.9329 18.3781 11.6129 18.3781Z"
                fill="white"
              />
              <defs>
                <clipPath id="clip0_8737_38395">
                  <rect
                    x="0.513672"
                    y="4.70068"
                    width="24"
                    height="16"
                    rx="2.28571"
                    fill="white"
                  />
                </clipPath>
              </defs>
            </svg>
            <div>Helper</div>
          </div>
        </div>
      </div>
    </section>

    <!-- DATA ANALYZER -->
    <section :class="currentScreen === 'dataAnalyzer' ? 'py-5' : 'd-none'">
      <h5 class="text-center mb-4">Data Analyzer</h5>
      <NuxtImg
        loading="lazy"
        src="/assets/images/walkthrough/2.webp"
        class="w-100 mb-3 d-none d-md-block"
      />
      <NuxtImg
        loading="lazy"
        src="/assets/images/walkthrough/2a.webp"
        class="w-100 mb-3 d-md-none"
      />
      <p class="fs-9 text-center mb-5 text-neutral-700">
        NbS Tool can generate data from a polygon or a point of interest
        selected by users. The data displayed is in the form of baseline data
        (existing condition) and benefit data (estimated data obtained from
        calculations after the intervention).
      </p>
      <div class="row mb-5">
        <div class="col-md-6">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/2.1.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Select Area of Interest</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            To be able to analyze the area of interest, users must draw a
            polygon or upload a shapefile (if users already have a polygon map)
          </p>
          <h6 class="mb-2 fs-8">Draw polygon</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            This feature allows users to choose the location of their project by
            defining each vertex or corners to indicate the boundaries of
            project location .
          </p>
          <h6 class="mb-2 fs-8">Upload SHP file</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            This feature allows users to upload a zip file that contains the
            digital vector format files (SHP, SHX, DBF and PRJ) of their
            specific location of their project .`
          </p>
        </div>
      </div>
      <div class="row mb-5">
        <div class="col-md-6 mb-3 mb-md-0">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/2.2.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Analyze Current Condition Data</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            After successfully drawing a polygon, it will display the results of
            the current condition data analysis for the selected area of
            interest.
          </p>
          <div class="row mb-3">
            <div class="col-6">
              <NuxtImg
                loading="lazy"
                src="/assets/images/walkthrough/2.3b.png"
                class="w-100"
              />
            </div>
            <div class="col-6 d-flex flex-column justify-content-center">
              <p class="fs-9 text-neutral-700">
                For more detailed information, click 'Show Detailed Condition'
                button.
              </p>
            </div>
          </div>
          <div class="row">
            <div class="col-6">
              <NuxtImg
                loading="lazy"
                src="/assets/images/walkthrough/2.3a.png"
                class="w-100"
              />
            </div>
            <div class="col-6 d-flex flex-column justify-content-center">
              <p class="fs-9 text-neutral-700">
                If users are satisfied with the result, click the 'Select
                Intervention Type' button to continue.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div class="row mb-5">
        <div class="col-md-6">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/2.3.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Select Intervention Type</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            After user click `select intervention type` button, there will be a
            parameters that have to be inputted.
          </p>
          <h6 class="mb-2 fs-8">Choose intervention type</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            Users must choose the intervention type that will be carried out:
            avoided deforestation or ecosystem restoration, along with the
            parameters that needs to be calculated.
          </p>
          <div class="row mb-3">
            <div class="col-6 all-center gap-2 fs-7">
              <NbsIconMapAvoidDeforestation
                filled
                style="width: 50px; height: 50px"
              />
              Avoided Deforestation
            </div>
            <div class="col-6 all-center gap-2 fs-7">
              <NbsIconMapEcosystemRestoration
                filled
                style="width: 50px; height: 50px"
              />
              Ecosystem Restoration
            </div>
          </div>
          <h6 class="mb-2 fs-8">Set project duration</h6>
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/2.5.png"
            class="w-100"
            style="max-width: 300px"
          />
          <p class="fs-9 text-neutral-700">
            User must determine how long the project will be developed.
          </p>
        </div>
      </div>
      <div class="row">
        <div class="col-md-6">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/2.4a.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Analyze Benefit Data</h6>
          <p class="fs-9 mb-3 text-neutral-700">
            After successfully inputting the parameters, it will display the
            results of the benefit data analysis
          </p>
          <div class="row mb-3">
            <div class="col-6">
              <NuxtImg
                loading="lazy"
                src="/assets/images/walkthrough/2.4b.webp"
                class="w-100"
              />
            </div>
            <div class="col-6 d-flex flex-column justify-content-center">
              <p class="fs-9 text-neutral-700">
                To see more detailed information, press the 'Show Detailed
                Condition' button.
              </p>
            </div>
          </div>
          <div class="row mb-3">
            <div class="col-6">
              <NuxtImg
                loading="lazy"
                src="/assets/images/walkthrough/2.4c.webp"
                class="w-100"
              />
            </div>
            <div class="col-6 d-flex flex-column justify-content-center">
              <p class="fs-9 text-neutral-700">
                If users are satisfied with the result, click 'Generat Project
                Document' button to continue the analysis process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROJECT MANAGEMENT -->
    <section :class="currentScreen === 'projectManagement' ? 'py-5' : 'd-none'">
      <h5 class="text-center mb-4">Project Management</h5>
      <NuxtImg
        loading="lazy"
        src="/assets/images/walkthrough/3.webp"
        class="w-100 mb-3"
      />
      <p class="fs-9 text-center mb-5 text-neutral-700">
        Project Management enables users to oversee created projects, generate
        document templates, download data, and perform actions such as viewing,
        adding, removing, and editing projects.
      </p>
      <div class="row mb-5">
        <div class="col-md-6 all-center">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/3.1.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Project Management Dashboard</h6>
          <p class="fs-9 mb-2 text-neutral-700">
            The Project Management Dashboard allow users to manage their
            projects, offering features such as:
          </p>
          <ul class="fs-9 text-neutral-700">
            <li>View previously created projects</li>
            <li>Select the desired documentation template</li>
            <li>Remove selected projects</li>
            <li>Send project documentation results for expert review</li>
          </ul>
        </div>
      </div>
      <div class="row mb-5">
        <div class="col-md-6 all-center">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/3.2a.webp"
            class="w-100"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Project Detail Page</h6>
          <p class="fs-9 mb-2 text-neutral-700">
            Users can revisit information about previously mapped baseline and
            benefit data. The created documents will be listed, and users can
            submit the final documents.
          </p>
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/3.2b.webp"
            class="w-100 mb-2"
            style="max-width: 200px"
          />
          <p class="fs-9 mb-2 text-neutral-700">
            To generate the document of project, click ‘Generate New Project
            Document’ Button
          </p>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              class="mb-1"
            >
              <path
                d="M25.1406 5.76131C26.1511 6.77177 26.1677 8.40487 25.1779 9.43561L15.6983 19.3075C15.2166 19.8092 14.5554 20.0992 13.86 20.1138L9.87818 20.1973L9.96228 16.1889C9.97654 15.5093 10.2539 14.8617 10.7359 14.3824L20.4257 4.74801C21.4516 3.7279 23.1096 3.73027 24.1327 4.75332L25.1406 5.76131Z"
                fill="#4A5468"
              />
              <path
                opacity="0.3"
                d="M15.4471 2.87091C16.0915 2.87091 16.6138 3.39325 16.6138 4.03758C16.6138 4.68191 16.0915 5.20424 15.4471 5.20424H7.39714C6.10847 5.20424 5.0638 6.24891 5.0638 7.53758V21.5376C5.0638 22.8262 6.10847 23.8709 7.39714 23.8709H21.3971C22.6858 23.8709 23.7305 22.8262 23.7305 21.5376V15.7042C23.7305 15.0599 24.2528 14.5376 24.8971 14.5376C25.5415 14.5376 26.0638 15.0599 26.0638 15.7042V21.5376C26.0638 24.1149 23.9745 26.2042 21.3971 26.2042H7.39714C4.81981 26.2042 2.73047 24.1149 2.73047 21.5376V7.53758C2.73047 4.96025 4.81981 2.87091 7.39714 2.87091H15.4471Z"
                fill="#4A5468"
              />
            </svg>
            <div>Button to edit the project detail</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-2">
            <svg
              width="25"
              viewBox="0 0 43 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.899414"
                y="1.0376"
                width="41"
                height="29"
                rx="14.5"
                stroke="#044C3E"
              />
              <g clip-path="url(#clip0_8989_51073)">
                <path
                  d="M13.1494 15.5376C13.1494 15.5376 16.1494 9.5376 21.3994 9.5376C26.6494 9.5376 29.6494 15.5376 29.6494 15.5376C29.6494 15.5376 26.6494 21.5376 21.3994 21.5376C16.1494 21.5376 13.1494 15.5376 13.1494 15.5376Z"
                  stroke="#044C3E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M21.3994 17.7876C22.6421 17.7876 23.6494 16.7802 23.6494 15.5376C23.6494 14.295 22.6421 13.2876 21.3994 13.2876C20.1568 13.2876 19.1494 14.295 19.1494 15.5376C19.1494 16.7802 20.1568 17.7876 21.3994 17.7876Z"
                  stroke="#044C3E"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0_8989_51073">
                  <rect
                    width="18"
                    height="18"
                    fill="white"
                    transform="translate(12.3994 6.5376)"
                  />
                </clipPath>
              </defs>
            </svg>
            <div>Button to view the project documentation</div>
          </div>
          <div class="d-flex gap-3 fs-9 align-items-center mb-1">
            <svg
              width="25"
              viewBox="0 0 43 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.399414"
                y="0.537598"
                width="42"
                height="30"
                rx="15"
                fill="#077F68"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M29.4297 7.50729C29.5974 7.6749 29.6691 7.90211 29.6448 8.12071C29.638 8.18198 29.6237 8.24259 29.6018 8.30101L24.3573 23.2854C24.2557 23.5756 23.9872 23.7745 23.68 23.787C23.3727 23.7995 23.089 23.6232 22.9641 23.3422L20.0812 16.8558L13.5948 13.973C13.3138 13.8481 13.1375 13.5643 13.15 13.257C13.1626 12.9498 13.3614 12.6813 13.6517 12.5797L28.636 7.33521C28.6948 7.3132 28.7558 7.29883 28.8174 7.29208C28.8628 7.2871 28.9082 7.28629 28.9532 7.28954C29.1268 7.30194 29.297 7.37453 29.4297 7.50729ZM26.0452 9.83122L15.9327 13.3706L20.4833 15.3931L26.0452 9.83122ZM21.544 16.4537L27.1058 10.8919L23.5665 21.0043L21.544 16.4537Z"
                fill="white"
              />
            </svg>
            <div>
              Button to submit project documentation to be reviewed by expert
            </div>
          </div>
        </div>
      </div>
      <div class="row mb-5">
        <div class="col-md-6 all-center">
          <NuxtImg
            loading="lazy"
            src="/assets/images/walkthrough/3.3.webp"
            class="w-100 mb-md-0 mb-3"
          />
        </div>
        <div class="col-md-6 d-flex flex-column justify-content-center">
          <h6 class="mb-2">Project Documentation</h6>
          <p class="fs-9 mb-2 text-neutral-700">
            Users can create pre-feasibility documents for projects using the
            following standardize templates:
          </p>
          <h6 class="fs-8 mb-2">1. General Template</h6>
          <h6 class="fs-8 mb-2">2. Carbon, Climate and Biodiversity (CCB)</h6>
          <ul class="fs-9">
            <li>Fill out the form according to the selected template.</li>
            <li>
              A progress bar indicator will show the process of filling out the
              form.
            </li>
            <li>
              Users can download uncompleted documents and save them as draft
              for later editing.
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
