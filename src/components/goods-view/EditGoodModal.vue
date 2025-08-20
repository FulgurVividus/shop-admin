<template>
  <section class="section--editGoodModal">
    <div v-if="isVisible" class="modal--backdrop" @click.self="closeModal">
      <form class="modal section--form" @submit.prevent="handleEditGood">
        <!-- image -->
        <div class="section--form__input">
          <label for="image">Ссылка картины</label>
          <input
            type="text"
            inputmode="text"
            id="image"
            name="image"
            placeholder="Ссылка картины"
            :value="product.img"
            ref="imgUrl"
          />
        </div>

        <!-- name -->
        <div class="section--form__input">
          <label for="name">Название</label>
          <input
            type="text"
            inputmode="text"
            id="name"
            name="name"
            placeholder="Название"
            :value="product.name"
            ref="name"
          />
        </div>

        <!-- category -->
        <div class="section--form__input">
          <label for="category">Категория</label>
          <select
            name="category"
            id="category"
            :value="product.category"
            ref="category"
          >
            <option
              v-for="item in categoryOptions"
              :key="item.value"
              :value="item.value"
            >
              {{ item.title }}
            </option>
          </select>
        </div>

        <!-- quantity -->
        <div class="section--form__input">
          <label for="quantity">Количество</label>
          <input
            type="number"
            inputmode="numeric"
            id="quantity"
            name="quantity"
            placeholder="Количество"
            :value="product.quantity"
            ref="quantity"
          />
        </div>

        <!-- price -->
        <div class="section--form__input">
          <label for="price">Цена</label>
          <input
            type="number"
            inputmode="numeric"
            id="price"
            name="price"
            placeholder="Цена"
            :value="product.price"
            ref="price"
          />
        </div>

        <!-- sales -->
        <div class="section--form__input">
          <label for="sales">Продажи</label>
          <input
            type="number"
            inputmode="numeric"
            id="sales"
            name="sales"
            placeholder="Продажи"
            :value="product.sales"
            ref="sales"
          />
        </div>

        <!-- status -->
        <div class="section--form__input">
          <label for="status">Статус</label>
          <select
            name="status"
            id="status"
            :value="product.status"
            ref="status"
          >
            <option
              v-for="item in statusOptions"
              :key="item.value"
              :value="item.value"
            >
              {{ item.title }}
            </option>
          </select>
        </div>

        <div class="form--buttons">
          <button type="submit" title="Редактировать" class="form--button__add">
            {{ isEditing ? "В процессе..." : "Редактировать" }}
          </button>
          <button
            type="reset"
            title="Закрыть"
            class="form--button__close"
            @click="closeModal"
          >
            Закрыть
          </button>
        </div>
      </form>
    </div>

    <Loader v-if="isEditing" />
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop, Ref } from "vue-property-decorator";
import ProductInterface from "@/types/product.types";
import Loader from "../ui/Loader.vue";

@Component({
  name: "edit-good-modal",
  components: {
    Loader,
  },
})
export default class EditGoodModal extends Vue {
  @Prop({ type: Boolean, default: false }) isVisible!: boolean;
  @Prop({ type: Object }) product!: ProductInterface;

  @Ref("imgUrl") readonly imgUrl!: HTMLInputElement;
  @Ref("name") readonly name!: HTMLInputElement;
  @Ref("category") readonly category!: HTMLSelectElement;
  @Ref("quantity") readonly quantity!: HTMLInputElement;
  @Ref("price") readonly price!: HTMLInputElement;
  @Ref("sales") readonly sales!: HTMLInputElement;
  @Ref("status") readonly status!: HTMLSelectElement;

  public isEditing: boolean = false;

  //
  public categoryOptions: { value: string; title: string }[] = [
    {
      title: "Игры и Хобби",
      value: "Games & Hobbies",
    },
    {
      title: "Смартфоны и Гаджеты",
      value: "Smartphones & Gadgets",
    },
    {
      title: "Красота и Здоровье",
      value: "Beauty & Health",
    },
    {
      title: "Аудиотехника",
      value: "Audio Equipment",
    },
  ];

  public statusOptions: { value: string; title: string }[] = [
    {
      title: "Активный",
      value: "active",
    },
    {
      title: "Неактивный",
      value: "not active",
    },
  ];

  //
  public closeModal(): void {
    this.$emit("close");
  }

  public handleEditGood(): void {
    const payload = {
      id: this.product.id,
      img: this.imgUrl.value,
      name: this.name.value,
      category: this.category.value,
      quantity: +this.quantity.value,
      price: +this.price.value,
      sales: +this.sales.value,
      status: this.status.value,
    };

    this.isEditing = true;
    setTimeout(() => {
      this.$store.dispatch("updateGood", payload);
      this.closeModal();
      this.isEditing = false;
    }, 1500);
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/goods-styles/edit-good-modal'
</style>
