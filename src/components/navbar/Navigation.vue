<template>
  <section :class="['section--navigation', { hide: hideSidebar }]">
    <nav class="section--nav">
      <router-link to="/">
        <h1 class="section--nav__h1">Shop Admin</h1>
      </router-link>

      <menu class="section--menu">
        <li class="section--menu__li">
          <router-link to="/" class="section--menu__li__router">
            <i class="fa-solid fa-wrench" style="display: block"></i>
            <span>Панель управления</span>
          </router-link>
        </li>
        <li class="section--menu__li">
          <router-link to="/goods" class="section--menu__li__router">
            <i class="fa-solid fa-shop" style="display: block"></i>
            <span>Товары</span>
          </router-link>
        </li>
        <li class="section--menu__li">
          <router-link to="/categories" class="section--menu__li__router">
            <i class="fa-solid fa-layer-group" style="display: block"></i>
            <span>Категории</span>
          </router-link>
        </li>
        <li class="section--menu__li">
          <router-link to="/sales" class="section--menu__li__router">
            <i class="fa-solid fa-dollar-sign" style="display: block"></i>
            <span>Продажи</span>
          </router-link>
        </li>
      </menu>
    </nav>

    <button
      :title="hideSidebar ? 'Вскрыть панель' : 'Скрыть панель'"
      type="button"
      class="section--button"
      @click="toggleSidebarMenu"
    >
      {{ hideSidebar ? "=" : "Скрыть панель" }}
    </button>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";

@Component({
  name: "navigation",
})
export default class Navigation extends Vue {
  public hideSidebar: boolean = false;

  public toggleSidebarMenu(): void {
    this.hideSidebar = !this.hideSidebar;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/navbar-styles/navigation'
</style>
