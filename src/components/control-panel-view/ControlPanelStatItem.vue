<template>
  <section class="section--statItem">
    <div
      class="section--div"
      :class="{
        'section--div--orders-left-border': stat.title === 'Количество',
        'section--div--sales-left-border': stat.title === 'Прибыль',
        'section--div--clients-left-border': stat.title === 'Продажи',
      }"
    >
      <p class="section--div__p1">{{ stat.title }}</p>
      <p class="section--div__p2" v-if="stat.title === 'Количество'">
        {{ quantityTotalNumber }}
      </p>
      <p class="section--div__p2" v-if="stat.title === 'Прибыль'">
        <span v-if="stat.title === 'Прибыль'"></span>
        {{ revenueTotalNumber }}
      </p>
      <p class="section--div__p2" v-if="stat.title === 'Продажи'">
        {{ salesTotalNumber }}
      </p>

      <router-link
        to="/sales"
        class="section--div__link"
        v-if="stat.title === 'Количество'"
        >Подробнее</router-link
      >

      <div class="section--div__chart-container">
        <div
          v-for="product in products"
          :key="product.id"
          class="section--div__chart-container-bar-item"
          :class="{
            'section--div__chart-container-bar-item-orders':
              stat.title === 'Количество',
            'section--div__chart-container-bar-item-sales':
              stat.title === 'Прибыль',
            'section--div__chart-container-bar-item-clients':
              stat.title === 'Продажи',
          }"
          :style="getBarHeightStyle(stat.title, product)"
        >
          <span
            class="section--div__chart-container-bar-item-hover-text"
            v-if="stat.title"
            >{{ product.name }}:
            {{ stat.title === "Количество" ? product.quantity : "" }}
            {{
              stat.title === "Прибыль"
                ? `$${product.sales * product.price}`
                : ""
            }}
            {{ stat.title === "Продажи" ? product.sales : "" }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";
import StatInterface from "@/types/stat.types";
import ProductInterface from "@/types/product.types";

@Component({
  name: "control-panel-stat-item",
})
export default class ControlPanelStatItem extends Vue {
  @Prop({ type: Object }) readonly stat!: StatInterface;
  @Prop({ type: Array }) readonly products!: ProductInterface[];

  //
  public get quantityTotalNumber(): number {
    return this.products
      .map((pr) => pr.quantity)
      .reduce((acc, curr) => acc + curr, 0);
  }
  public get revenueTotalNumber(): string {
    return this.products
      .map((pr) => {
        return pr.sales * pr.price;
      })
      .reduce((acc, curr) => acc + curr, 0)
      .toLocaleString("ru-RU", { style: "currency", currency: "USD" });
  }
  public get salesTotalNumber(): number {
    return this.products
      .map((pr) => pr.sales)
      .reduce((acc, curr) => acc + curr, 0);
  }

  public getBarHeightStyle(title: string, product: ProductInterface) {
    let height: Record<string, string> = { height: `` };

    switch (title) {
      case "Количество":
        height.height = `${product.quantity}px`;
        break;

      case "Прибыль":
        height.height = `${product.price}px`;
        break;

      case "Продажи":
        height.height = `${product.sales}px`;
        break;
    }

    return height;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/control-panel-styles/control-panel-state-item'
</style>
