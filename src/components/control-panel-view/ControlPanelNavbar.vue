<template>
  <section class="section--controlPanelNavbar">
    <header class="section--header">
      <h1 class="section--header__h1">Панель управления</h1>
    </header>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
  name: "control-panel-navbar",
})
export default class ControlPanelNavbar extends Vue {}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/control-panel-styles/control-panel-navbar'
</style>
