<template>
  <section class="section--controlPanelTableNavigation">
    <div class="section--div">
      <h1 class="section--div__h1">Лидеры Продаж</h1>

      <search class="section--div__search">
        <form class="section--div__search__form">
          <input
            name="tableSearch"
            id="tableSearch"
            type="search"
            inputmode="search"
            placeholder="Поиск..."
            v-model="searchValue"
            ref="searchInput"
            @keyup.esc="handleEscape"
          />
        </form>
      </search>
    </div>

    <!-- table itself -->
    <div class="section--div2" v-if="products && !searchValue">
      <table class="section--div2__table">
        <thead class="section--div2__table--thead">
          <tr class="section--div2__table--thead--tr">
            <th>
              <span>Фото</span>
            </th>
            <th>
              <span>Название</span>
            </th>
            <th>
              <span>Категория</span>
            </th>
            <th>
              <span>Количество</span>
            </th>
            <th>
              <span>Цена</span>
            </th>
            <th>
              <span>Продажи</span>
            </th>
          </tr>
        </thead>

        <tbody class="section--div2__table--tbody">
          <tr
            class="section--div2__table--tbody--tr"
            v-for="product in products"
            :key="product.id"
          >
            <td>
              <img :src="product.img" :alt="product.name" />
            </td>
            <td>
              <span>
                {{ product.name }}
              </span>
            </td>
            <td>
              <span>
                {{
                  product.category === "Games & Hobbies" ? "Игры и Хобби" : ""
                }}
                {{
                  product.category === "Smartphones & Gadgets"
                    ? "Смартфоны и Гаджеты"
                    : ""
                }}
                {{
                  product.category === "Beauty & Health"
                    ? "Красота и Здоровье"
                    : ""
                }}
                {{
                  product.category === "Audio Equipment" ? "Аудиотехника" : ""
                }}
              </span>
            </td>
            <td>
              <span>
                {{ product.quantity }}
              </span>
            </td>
            <td>
              <span>${{ product.price }}</span>
            </td>
            <td>
              <span>
                {{ product.sales }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 class="section--h2__not-found" v-else>Не найдено :(</h2>
  </section>
</template>

<script lang="ts">
import { Vue, Component, Ref } from "vue-property-decorator";
import ProductInterface from "@/types/product.types";

@Component
export default class ControlPanelTable extends Vue {
  public searchValue: string = "";
  @Ref("searchInput") readonly searchInput!: HTMLInputElement;

  public handleEscape(): void {
    this.searchInput.blur();
  }

  public get products(): ProductInterface[] {
    if (this.searchValue.length > 0) {
      return this.$store.getters.getProducts.filter(
        (product: ProductInterface) => {
          return product.name
            .toLowerCase()
            .includes(this.searchValue.toLowerCase());
        }
      );
    }
    return this.$store.getters.getProducts;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/control-panel-styles/control-panel-table'
</style>
