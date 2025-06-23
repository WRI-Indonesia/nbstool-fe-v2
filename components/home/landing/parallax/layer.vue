<script lang="ts">
export default defineNuxtComponent({
  props: {
    speed: { type: Number, required: true, default: 1 },
    image: { type: String, required: true },
    height: { type: String, default: "100%" },
    width: { type: String, default: "100%" },
    left: { type: [Number, String], default: "auto" },
    right: { type: [Number, String], default: "auto" },
    bottom: { type: Number, required: true },
  },
  setup(props) {
    const { speed, image, height, width, left, right, bottom } = props;
    return { speed, image, height, width, left, right, bottom };
  },
  data() {
    return {
      scrollY: 0,
    };
  },
  methods: {
    handleScroll() {
      this.$data.scrollY = window.scrollY;
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
  computed: {
    layerStyle() {
      const { image, left, height, speed, width, right, bottom } = this.$props;
      const { scrollY } = this.$data;
      const yOffset = scrollY * speed;
      return {
        // backgroundImage: `url("${image}")`,
        transform: `translateY(-${yOffset}px)`,
        width: `${width}`,
        height: `${height}`,
        left: `${left}px`,
        right: `${right}px`,
        bottom: `${bottom}px`,
      };
    },
  },
});
</script>

<template>
  <!-- <div> -->
  <!-- <div class="parallax-layer" :style="layerStyle"> -->
  <!-- <img style="display: none" :src="`${image}`" loading="eager" alt="" /> -->
  <!-- :style="{
        transform: `translateY(-${scrollY * speed})`,
        width: `${width}`,
        height: `${height}`,
        left: `${left}px`,
        right: `${right}px`,
        bottom: `${bottom}px`,
      }" -->
  <!-- </div> -->
  <NuxtImg
    class="parallax-layer w-100 position-absolute"
    loading="eager"
    :src="`${image}`"
    :style="layerStyle"
    alt=""
    format="webp"
    preload
    fetchpriority="high"
  />
</template>

<style scoped lang="scss">
.parallax-layer {
  position: absolute;
  // background-size: cover;
  // background-repeat: no-repeat;
  // background-position: center;
  // transform-origin: center center;
  // will-change: transform;
}
</style>
