<template>
  <section class="section--app">
    <Navigation />

    <main class="section--main">
      <router-view />
    </main>
  </section>
</template>

<script lang="ts">
import { Vue, Component } from "vue-property-decorator";
import Navigation from "./components/navbar/Navigation.vue";

@Component({
  name: "app",
  components: {
    Navigation,
  },
})
export default class App extends Vue {}
</script>

<style lang="sass">
*
  margin: 0
  padding: 0
  box-sizing: border-box

button
  cursor: pointer
  border: none
  outline: none
  background-color: transparent

a
  text-decoration: none
  color: #71797E

li
  list-style: none

.router-link-exact-active
  color: #1E90FF

.section--app
  width: 100%
  display: flex
  height: 100dvh

.section--main
  flex: 1
  background-color: #F0F8FF
  overflow-y: auto
</style>
