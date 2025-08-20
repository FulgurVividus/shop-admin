<template>
  <section class="section--goodsNavbar">
    <header class="section--header">
      <h1 class="section--header__h1">Товары</h1>

      <button type="button" title="Добавить Товар" @click="showModal = true">
        Добавить Товар
      </button>
    </header>

    <AddGoodModal :isVisible="showModal" @close="showModal = false" />
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import AddGoodModal from "./AddGoodModal.vue";

@Component({
  name: "goods-navbar",
  components: {
    AddGoodModal,
  },
})
export default class GoodsNavbar extends Vue {
  public showModal: boolean = false;
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/goods-styles/goods-navbar'
</style>
