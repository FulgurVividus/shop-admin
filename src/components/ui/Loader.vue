<template>
  <section>
    <div class="loader--backdrop">
      <div class="loader"></div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "loader",
})
export default class Loader extends Vue {}
</script>

<style scoped lang="sass">
.loader--backdrop
  position: fixed
  top: 0
  left: 0
  width: 100%
  height: 100%
  background-color: rgba(0, 0, 0, 0.5)
  backdrop-filter: blur(5px)
  display: flex
  justify-content: center
  align-items: center
  z-index: 999

.loader
  width: 50px
  aspect-ratio: 1
  border-radius: 50%
  border: 8px solid
  border-color: #71797E #D3D3D3
  animation: l1 1s infinite

@keyframes l1
  to
    transform: rotate(.5turn)
</style>
