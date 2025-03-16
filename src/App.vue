<template>
  <div class="flex flex-col min-h-screen font-[Nunito]">
    <the-header />
    <the-loader />
    <div class="flex-1 my-5 flex h-full">
      <router-view />
    </div>
    <the-footer />
  </div>
</template>
<script lang="ts">
import TheFooter from './components/TheFooter.vue'
import TheHeader from './components/Header/TheHeader.vue'
import TheLoader from './components/TheLoader.vue'

export default {
  components: {
    TheHeader,
    TheFooter,
    TheLoader,
  },
}
</script>
