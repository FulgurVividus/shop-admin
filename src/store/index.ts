import Vue from "vue";
import Vuex from "vuex";

import StateInterface from "@/types/state.types";
import generateUniqueId from "@/utils/generateUniqueId";
import generateUniqueSalesId from "@/utils/generateUniqueSalesId";
import { OPTIONS } from "@/constants/constants";

Vue.use(Vuex);

export default new Vuex.Store<StateInterface>({
  //
  state() {
    return {
      stats: {
        orders: {
          id: 1,
          title: "Количество",
          total: 0,
        },
        sales: {
          id: 2,
          title: "Прибыль",
          total: 0,
        },
        clients: {
          id: 3,
          title: "Продажи",
          total: 0,
        },
      },

      products: [
        {
          id: generateUniqueId(),
          img: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          name: "Гарри Потер",
          category: "Games & Hobbies",
          quantity: 20,
          price: 40,
          sales: 54,
          status: "active",
          salesStats: {
            id: generateUniqueSalesId(),
            client: "Виктория Ким",
            date: new Intl.DateTimeFormat("ru-Ru", OPTIONS).format(
              new Date(2025, 7, 10)
            ),
            totalPrice: 983,
            status: "delivered",
          },
        },
        {
          id: generateUniqueId(),
          img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          name: "Iphone",
          category: "Smartphones & Gadgets",
          quantity: 15,
          price: 120,
          sales: 80,
          status: "active",
          salesStats: {
            id: generateUniqueSalesId(),
            client: "Юрий Морозов",
            date: new Intl.DateTimeFormat("ru-Ru", OPTIONS).format(
              new Date(2025, 7, 11)
            ),
            totalPrice: 6,
            status: "delivered",
          },
        },
        {
          id: generateUniqueId(),
          img: "https://images.unsplash.com/photo-1598460880248-71ec6d2d582b?q=80&w=707&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          name: "Косметика",
          category: "Beauty & Health",
          quantity: 70,
          price: 24,
          sales: 98,
          status: "active",
          salesStats: {
            id: generateUniqueSalesId(),
            client: "Ксения Анварова",
            date: new Intl.DateTimeFormat("ru-Ru", OPTIONS).format(
              new Date(2025, 7, 12)
            ),
            totalPrice: 394,
            status: "delivered",
          },
        },
        {
          id: generateUniqueId(),
          img: "https://images.unsplash.com/photo-1625403635518-6120c37b98c2?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          name: "Аудио Записыватель",
          category: "Audio Equipment",
          quantity: 36,
          price: 98,
          sales: 30,
          status: "not active",
          salesStats: {
            id: generateUniqueSalesId(),
            client: "Шохрух Самонов",
            date: new Intl.DateTimeFormat("ru-Ru", OPTIONS).format(
              new Date(2025, 7, 13)
            ),
            totalPrice: 91,
            status: "delivered",
          },
        },
        {
          id: generateUniqueId(),
          img: "https://images.unsplash.com/photo-1701992678972-d5a053ad0fb0?q=80&w=657&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          name: "Шампунь",
          category: "Beauty & Health",
          quantity: 16,
          price: 20,
          sales: 38,
          status: "not active",
          salesStats: {
            id: generateUniqueSalesId(),
            client: "Екатерина Жукова",
            date: new Intl.DateTimeFormat("ru-RU", OPTIONS).format(
              new Date(2025, 7, 18)
            ),
            totalPrice: 850,
            status: "on the way",
          },
        },
      ],
    };
  },
  //
  getters: {
    getStats(state) {
      return state.stats;
    },
    getProducts(state) {
      return state.products;
    },
  },
  //
  mutations: {
    addNewGood(state, payload) {
      state.products.push({
        id: generateUniqueId(),
        ...payload,
      });
    },
    deleteGood(state, id) {
      state.products = state.products.filter((pr) => pr.id !== id);
    },
    updateGood(state, payload) {
      state.products = state.products.map((pr) => {
        if (pr.id === payload.id) {
          return { ...pr, ...payload };
        }
        return pr;
      });
    },
  },
  //
  actions: {
    addNewGood(context, payload) {
      context.commit("addNewGood", payload);
    },
    deleteGood(context, id) {
      context.commit("deleteGood", id);
    },
    updateGood(context, payload) {
      context.commit("updateGood", payload);
    },
  },
  //
  modules: {},
});
