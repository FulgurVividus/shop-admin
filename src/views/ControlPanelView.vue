<template>
  <section class="section--controlPanel">
    <ControlPanelNavbar />

    <ControlPanelStats />

    <ControlPanelTable />
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import ControlPanelNavbar from "@/components/control-panel-view/ControlPanelNavbar.vue";
import ControlPanelStats from "@/components/control-panel-view/ControlPanelStats.vue";
import ControlPanelTable from "@/components/control-panel-view/ControlPanelTable.vue";

@Component({
  name: "control-panel-view",
  components: {
    ControlPanelNavbar,
    ControlPanelStats,
    ControlPanelTable,
  },
})
export default class ControlPanelView extends Vue {
  mounted() {
    document.title = "Shop Admin | Панель управления";
  }
}
</script>

<style scoped lang="sass">
.section--controlPanel
  padding: 20px
  display: flex
  flex-direction: column
  width: 100%
</style>
