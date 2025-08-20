<template>
  <section class="section--goods">
    <GoodsNavbar />

    <GoodsTable />
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import GoodsNavbar from "@/components/goods-view/GoodsNavbar.vue";
import GoodsTable from "@/components/goods-view/GoodsTable.vue";

@Component({
  name: "goods-view",
  components: {
    GoodsNavbar,
    GoodsTable,
  },
})
export default class GoodsView extends Vue {
  mounted() {
    document.title = "Shop Admin | Товары";
  }
}
</script>

<style scoped lang="sass">
.section--goods
  padding: 20px
  display: flex
  flex-direction: column
  width: 100%
</style>
