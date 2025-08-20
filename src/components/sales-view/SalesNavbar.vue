<template>
  <section class="section--salesNavbar">
    <header class="section--header">
      <h1 class="section--header__h1">Продажи</h1>
    </header>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "sales-navbar",
})
export default class SalesNavbar extends Vue {}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/sales-styles/sales-navbar'
</style>
