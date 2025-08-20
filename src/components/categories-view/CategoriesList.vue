<template>
  <section class="section--categoriesList">
    <draggable v-model="categories" tag="ul">
      <li
        v-for="category in categories"
        :key="category"
        class="draggable--item"
      >
        <span>
          <i class="fa-brands fa-dropbox"></i>
          {{ category.toString() === "Games & Hobbies" ? "Игры и Хобби" : "" }}
          {{
            category.toString() === "Smartphones & Gadgets"
              ? "Смартфоны и Гаджеты"
              : ""
          }}
          {{
            category.toString() === "Beauty & Health"
              ? "Красота и Здоровье"
              : ""
          }}
          {{ category.toString() === "Audio Equipment" ? "Аудиотехника" : "" }}
        </span>
      </li>
    </draggable>
  </section>
</template>

<script lang="ts">
import { Component, Ref, Vue } from "vue-property-decorator";
import ProductInterface from "@/types/product.types";
import draggable from "vuedraggable";

@Component({
  name: "categories-list",
  components: {
    draggable,
  },
})
export default class CategoriesList extends Vue {
  public categories: string[] = [];

  //
  mounted() {
    const uniqueCategories: string[] = [];

    const copiedCategories = [
      ...this.$store.getters.getProducts.map(
        (pr: ProductInterface) => pr.category
      ),
    ];
    for (let i = 0; i < copiedCategories.length; i++) {
      if (!uniqueCategories.includes(copiedCategories[i])) {
        uniqueCategories.push(copiedCategories[i]);
      }
    }

    this.categories = uniqueCategories;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/categories-styles/categories-list'
</style>
