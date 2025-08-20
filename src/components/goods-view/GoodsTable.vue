<template>
  <section class="section--goodsTable">
    <div class="section--div1">
      <!-- searching filter -->
      <div class="section--div1--div__filter filter-1">
        <label for="searchFilter">Сортировать по:</label>
        <form>
          <search>
            <input
              id="searchFilter"
              type="search"
              inputmode="search"
              placeholder="Назваиние товара..."
              v-model="searchValue"
              ref="searchInput"
              @keyup.esc="handleEscape"
            />
          </search>
        </form>
      </div>

      <!-- slider filter -->
      <div class="section--div1--div__filter filter-2">
        <label for="progressFiler">Цена:</label>
        <div style="display: flex; align-items: center; gap: 2px">
          <input
            id="progressFiler"
            type="range"
            min="1"
            max="4000"
            v-model="rangeValue"
          />
          <span>${{ rangeValue }}</span>
        </div>
      </div>

      <!-- status filter -->
      <div class="section--div1--div__filter filter-3">
        <label for="selectFilter">Статус:</label>
        <select name="selectFilter" id="selectFilter" v-model="selectedStatus">
          <option
            v-for="item in selectFilterOption"
            :key="item.value"
            :value="item.value"
          >
            {{ item.title }}
          </option>
        </select>
      </div>
    </div>

    <!-- table itself -->
    <div class="section--div2" v-if="products && !searchValue">
      <table class="section--div2__table">
        <thead class="section--div2__table--thead">
          <tr class="section--div2__table--thead--tr">
            <th>
              <span>Фото</span>
            </th>
            <th
              @click="handleToggleSort"
              style="cursor: pointer; user-select: none"
            >
              <span>Название {{ isAlphabetical ? "↑" : "↓" }}</span>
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
              <span>Статус</span>
            </th>
            <th>
              <span>Действия</span>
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
              {{ product.name }}
            </td>
            <td>
              {{ product.category === "Games & Hobbies" ? "Игры и Хобби" : "" }}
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
              {{ product.category === "Audio Equipment" ? "Аудиотехника" : "" }}
            </td>
            <td>
              {{ product.quantity }}
            </td>
            <td>${{ product.price }}</td>
            <td
              :class="[
                { active: product.status === 'active' },
                { notActive: product.status === 'not active' },
              ]"
            >
              {{ product.status === "active" ? "Активный" : "Неактивный" }}
            </td>
            <td>
              <span>
                <i
                  class="fa-solid fa-pen"
                  title="Редактировать"
                  @click="
                    showModal = true;
                    selectedProduct = product;
                  "
                ></i>
                <i
                  class="fa-solid fa-trash"
                  title="Удалить"
                  @click="
                    handleDeleteGood(product.id);
                    isDeleting = true;
                  "
                ></i>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 class="section--h2__not-found" v-else>Не найдено :(</h2>

    <EditGoodModal
      :isVisible="showModal"
      :product="selectedProduct"
      @close="showModal = false"
    />
    <Loader v-if="isDeleting" />
  </section>
</template>

<script lang="ts">
import { Component, Ref, Vue } from "vue-property-decorator";
import ProductInterface from "@/types/product.types";
import EditGoodModal from "./EditGoodModal.vue";
import Loader from "../ui/Loader.vue";

@Component({
  name: "goods-table",
  components: {
    EditGoodModal,
    Loader,
  },
})
export default class GoodsTable extends Vue {
  @Ref("searchInput") readonly searchInput!: HTMLInputElement;

  public isDeleting: boolean = false;
  public showModal: boolean = false;

  public searchValue: string = "";
  public rangeValue: string = "1";
  public selectedStatus: string = "any";
  public isAlphabetical: boolean = false;

  public selectedProduct: ProductInterface | null = null;

  public selectFilterOption: { value: string; title: string }[] = [
    {
      value: "any",
      title: "Любой",
    },
    {
      value: "active",
      title: "Активный",
    },
    {
      value: "not active",
      title: "Неактивный",
    },
  ];

  //
  public handleEscape(): void {
    this.searchInput.blur();
  }
  public handleToggleSort(): void {
    this.isAlphabetical = !this.isAlphabetical;
  }

  //
  public get products(): ProductInterface[] {
    let filteredProducts: ProductInterface[] = [
      ...this.$store.getters.getProducts,
    ];

    if (this.searchValue.length > 0) {
      filteredProducts = filteredProducts.filter(
        (product: ProductInterface) => {
          return product.name
            .toLowerCase()
            .includes(this.searchValue.toLowerCase());
        }
      );
    }
    if (+this.rangeValue > 1) {
      filteredProducts = filteredProducts.filter(
        (product: ProductInterface) => {
          return product.price >= +this.rangeValue;
        }
      );
    }
    if (this.selectedStatus) {
      filteredProducts = filteredProducts.filter(
        (product: ProductInterface) => {
          if (this.selectedStatus === "any") {
            return this.$store.getters.getProducts;
          }
          return product.status === this.selectedStatus;
        }
      );
    }
    if (this.isAlphabetical) {
      filteredProducts = filteredProducts.sort(
        (a: ProductInterface, b: ProductInterface) => {
          return a.name.toLocaleLowerCase().localeCompare(b.name.toLowerCase());
        }
      );
    }

    return filteredProducts;
  }

  //
  public handleDeleteGood(id: string) {
    setTimeout(() => {
      this.$store.dispatch("deleteGood", id);
      this.isDeleting = false;
    }, 1500);
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/goods-styles/goods-table'
</style>
