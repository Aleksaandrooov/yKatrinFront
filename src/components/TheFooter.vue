<template>
  <the-container class="flex justify-between p-10">
    <h2>Copyright © 2024 - 2025 у<span class="text-purple-600">Катрин</span></h2>
    <h2 class="underline text-end">Кондитерский прилавок</h2>
  </the-container>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
import TheContainer from './TheContainer.vue'

export default defineComponent({
  components: {
    TheContainer,
  },
})
</script>
