<template>
  <section class="categories--navBar">
    <header class="section--header">
      <h1 class="section--header__h1">Категории Товаров</h1>
    </header>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
  name: "categories-navBar",
})
export default class CategoriesNavbar extends Vue {}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/categories-styles/categories-navbar'
</style>
