<template>
  <section class="section--addGoodModal">
    <div v-if="isVisible" class="modal--backdrop" @click.self="closeModal">
      <form class="modal section--form" @submit.prevent="handleAddGood">
        <!-- image -->
        <div class="section--form__input">
          <label for="image">Ссылка картины</label>
          <input
            type="url"
            inputmode="url"
            id="image"
            name="image"
            placeholder="Ссылка картины"
            v-model="imgUrl"
            required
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
            v-model="name"
            required
          />
        </div>

        <!-- category -->
        <div class="section--form__input">
          <label for="category">Категория</label>
          <select name="category" id="category" v-model="category">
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
            v-model="quantity"
            required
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
            v-model="price"
            required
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
            v-model="sales"
            required
          />
        </div>

        <!-- status -->
        <div class="section--form__input">
          <label for="status">Статус</label>
          <select name="status" id="status" v-model="status">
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
          <button
            type="submit"
            title="Добавить Товар"
            class="form--button__add"
          >
            Добавить Товар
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
  </section>
</template>

<script lang="ts">
import { Vue, Component, Prop } from "vue-property-decorator";

@Component({
  name: "add-good-modal",
})
export default class AddGoodModal extends Vue {
  @Prop({ type: Boolean, default: false }) isVisible!: boolean;

  //
  public imgUrl: string = "";
  public name: string = "";
  public category:
    | "Games & Hobbies"
    | "Smartphones & Gadgets"
    | "Beauty & Health"
    | "Audio Equipment" = "Games & Hobbies";
  public quantity: number | null = null;
  public price: number | null = null;
  public sales: number | null = null;
  public status: "active" | "not active" = "active";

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

  public handleAddGood(): void {
    const payload = {
      img: this.imgUrl,
      name: this.name,
      category: this.category,
      quantity: this.quantity,
      price: this.price,
      sales: this.sales,
      status: this.status,
    };

    this.$store.dispatch("addNewGood", payload);
    this.closeModal();
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/goods-styles/add-good-modal'
</style>
