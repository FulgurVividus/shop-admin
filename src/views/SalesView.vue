<template>
  <section class="section--sales">
    <SalesNavbar />

    <SalesTable />
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import SalesNavbar from "@/components/sales-view/SalesNavbar.vue";
import SalesTable from "@/components/sales-view/SalesTable.vue";

@Component({
  name: "sales-view",
  components: {
    SalesNavbar,
    SalesTable,
  },
})
export default class SalesView extends Vue {
  mounted() {
    document.title = "Shop Admin | Продажы";
  }
}
</script>

<style scoped lang="sass">
.section--sales
  padding: 20px
  display: flex
  flex-direction: column
  width: 100%
</style>
