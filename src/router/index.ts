import Vue from "vue";
import VueRouter, { RouteConfig } from "vue-router";

import GoodsView from "@/views/GoodsView.vue";
import CategoriesView from "@/views/CategoriesView.vue";
import SalesView from "@/views/SalesView.vue";
import ControlPanelView from "@/views/ControlPanelView.vue";

Vue.use(VueRouter);

const routes: Array<RouteConfig> = [
  {
    path: "/",
    name: "control-panel",
    component: ControlPanelView,
  },
  {
    path: "/goods",
    name: "goods",
    component: GoodsView,
  },
  {
    path: "/categories",
    name: "categories",
    component: CategoriesView,
  },
  {
    path: "/sales",
    name: "sales",
    component: SalesView,
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

export default router;
