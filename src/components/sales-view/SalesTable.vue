<template>
  <section class="section--salesTable">
    <!-- table itself -->
    <div class="section--div">
      <table class="section--div__table">
        <thead class="section--div__table--thead">
          <tr class="section--div__table--thead--tr">
            <th>
              <span>ID</span>
            </th>
            <th>
              <span>Клиент</span>
            </th>
            <th>
              <span>Дата</span>
            </th>
            <th>
              <span>Стоимость</span>
            </th>
            <th>
              <span>Статус</span>
            </th>
          </tr>
        </thead>

        <tbody class="section--div__table--tbody">
          <tr
            class="section--div__table--tbody--tr"
            v-for="sale in salesStats"
            :key="sale?.id"
          >
            <td>
              {{ sale?.id || Math.floor(Math.random() * (1000 - 1 + 1)) + 1 }}
            </td>
            <td>
              {{ sale?.client || "Неизвестн(ый/ая)" }}
            </td>
            <td>
              {{ sale?.date || "Сегодня" }}
            </td>
            <td>${{ sale?.totalPrice || "N" }}</td>
            <td>
              <span
                :class="[
                  { delivered: sale?.status === 'delivered' },
                  { onTheWay: sale?.status === 'on the way' },
                ]"
              >
                {{ sale?.status === "delivered" ? "Доставлено" : "В пути" }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import SalesStatsInterface from "@/types/salesStats.types";
import ProductInterface from "@/types/product.types";

@Component({
  name: "sales-table",
})
export default class SalesTable extends Vue {
  public get salesStats(): SalesStatsInterface[] {
    let copiedSalesStats = [
      ...this.$store.getters.getProducts.map(
        (pr: ProductInterface) => pr.salesStats
      ),
    ];

    return copiedSalesStats;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/sales-styles/sales-table'
</style>
