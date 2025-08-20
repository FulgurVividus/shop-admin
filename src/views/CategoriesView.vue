<template>
  <section class="section--categories">
    <CategoriesNavbar />

    <CategoriesList />
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import CategoriesNavbar from "@/components/categories-view/CategoriesNavbar.vue";
import CategoriesList from "@/components/categories-view/CategoriesList.vue";

@Component({
  name: "category-view",
  components: {
    CategoriesNavbar,
    CategoriesList,
  },
})
export default class CategoriesView extends Vue {
  mounted() {
    document.title = "Shop Admin | Категории";
  }
}
</script>

<style scoped lang="sass">
.section--categories
  padding: 20px
  display: flex
  flex-direction: column
  width: 100%
</style>
