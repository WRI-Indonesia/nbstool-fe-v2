<script lang="ts">
export default defineNuxtComponent({});
</script>

<template>
  <section id="social-not-found">
    <div
      class="p-3 rounded-2 bg-tertiary-100 border-1 border-tertiary-600 border-dashed"
    >
      <div class="p-3 rounded-3 bg-white bg-not-found">
        <div class="d-flex flex-column align-items-center gap-4">
          <span class="text-text-light-base-main fw-semibold fs-6">
            --Work in Progress--
          </span>
          <img
            src="@/assets/images/data-analyzer/people-not-found.png"
            alt="Not found image"
            style="height: 115px"
          />
          <span class="text-neutral-700 fw-medium fs-8 text-center">
            Currently we are working to collect the country specific data for
            this country.
          </span>
          <hr
            class="m-0 opacity-100 border-black"
            style="height: 1px; width: 30%"
          />

          <span class="text-neutral-700 fw-regular fs-9 text-center">
            Thank you for keep in touch with us!
          </span>
          <!-- <div class="d-flex flex-column align-items-center"></div> -->
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-not-found {
  background-image: url("assets/images/data-analyzer/people-bg-not-found.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  //   display: flex;
  //   flex-direction: column;
  //   align-items: center;
  //   justify-content: center;
}
</style>
