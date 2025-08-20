<template>
  <section class="section--controlPanelStats">
    <ul class="section--ul">
      <li v-for="stat in stats" :key="stat.id" class="section--ul__li">
        <ControlPanelStatItem :stat="stat" :products="products" />
      </li>
    </ul>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import ControlPanelStatItem from "./ControlPanelStatItem.vue";

@Component({
  name: "control-panel-stats",
  components: {
    ControlPanelStatItem,
  },
})
export default class ControlPanelStats extends Vue {
  public get stats() {
    return this.$store.getters.getStats;
  }

  public get products() {
    return this.$store.getters.getProducts;
  }
}
</script>

<style scoped lang="sass">
@use '../../styles/views-styles/control-panel-styles/control-panel-stats'
</style>
