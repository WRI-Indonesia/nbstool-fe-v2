<template>
  <div class="position-relative overflow-hidden min-vh-100">
    <HomeLandingParallaxLayer
      :speed="0"
      image="/parallax-bg.webp"
      :bottom="0"
    />
    <HomeLandingParallaxLayer
      :speed="0.22"
      image="/parallax-left.webp"
      height="704px"
      :left="0"
      :bottom="-200"
    />
    <HomeLandingParallaxLayer
      :speed="0.1"
      image="/parallax-right.webp"
      height="704px"
      :right="0"
      :bottom="-180"
    />
    <HomeLandingParallaxLayer
      :speed="0"
      image="/overlay-gradient.png"
      :bottom="0"
    />
    <div class="position-absolute top-0 h-100 w-100">
      <div class="h-100"><slot /></div>
    </div>
  </div>
</template>
