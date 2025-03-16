<template>
  <ul
    :class="[
      'flex text-neutral-500 font-semibold [font-size:15px] mx-4 transition-all px-1',
      { 'border-r border-l': scroll },
    ]"
  >
    <li
      v-if="category.length"
      v-for="item in category.filter((obj) => obj.id <= category.length / 2)"
      :class="[
        'cursor-pointer px-3 mx-1 py-1 rounded-xl hover:bg-gray-100 hover:text-purple-600 transition-all',
        { 'bg-gray-100 text-purple-600': select.id === item.id },
      ]"
      @click="clickToScroll(item.id)"
    >
      {{ item.name }}
    </li>
    <Skeleton v-else v-for="_ in 2" class="!w-20 !h-8 mr-3" />
    <div
      v-if="category.length"
      class="flex items-center px-3 justify-center text-black transition-all cursor-pointer group"
      @click="clickToScroll(-2)"
    >
      <NotebookText
        :size="22"
        stroke-width="1.75"
        class="group-hover:text-purple-700 transition-all"
        :style="{
          color: select.id === -2 ? 'rgb(126 34 206 / var(--tw-text-opacity, 1))' : '',
        }"
      />
    </div>
    <Skeleton v-else class="!w-8 !h-8" />
    <li
      v-if="category.length"
      v-for="item in category.filter((obj) => obj.id > category.length / 2)"
      :class="[
        'cursor-pointer px-3 mx-1 py-1 rounded-xl hover:bg-gray-100 hover:text-purple-600 transition-all',
        { 'bg-gray-100 text-purple-600': select.id === item.id },
      ]"
      @click="clickToScroll(item.id)"
    >
      {{ item.name }}
    </li>
    <Skeleton v-else v-for="_ in 2" class="!w-20 !h-8 ml-3" />
  </ul>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from 'vue'
import { categoryInterface } from './dto'
import { NotebookText } from 'lucide-vue-next'
import { Skeleton } from 'primevue'
import axios from 'axios'

export default defineComponent({
  emits: ['scrollTo'],
  props: ['select', 'scroll'],
  setup(_, context) {
    const category = ref<categoryInterface[]>([])

    onMounted(() => {
      const fetchCategory = async () => {
        const { data } = await axios.get('https://back.ykatrin.ru/api/getCategory')

        category.value = data
      }
      fetchCategory()
    })

    return {
      clickToScroll: (id: number) => context.emit('scrollTo', id),
      category,
    }
  },
  components: {
    NotebookText,
    Skeleton,
  },
})
</script>
