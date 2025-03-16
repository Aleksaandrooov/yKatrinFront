<template>
  <div class="relative flex justify-center" ref="itemRef">
    <div
      v-if="!loading"
      v-for="(item, i) in items"
      :key="i"
      :class="[
        'p-3 max-sm:p-0 rounded-xl transition-all duration-700 w-full',
        { 'absolute blur pointer-events-none opacity-0': i !== select },
      ]"
    >
      <div class="flex gap-1" v-if="item.tags.length > 0">
        <span v-for="(tag, i) in item.tags" :key="i" class="text-accent">#{{ tag }}</span>
      </div>
      <div class="flex flex-col items-center gap-1 max-sm:gap-0 mb-5 max-sm:mb-2">
        <h2 class="text-5xl font-semibold max-lg:text-4xl max-sm:text-2xl">
          {{ item.title }}
        </h2>
        <span class="text-accent max-sm:text-sm">{{ item.description }}</span>
      </div>
      <img
        class="rounded-2xl my-auto h-[550px] object-cover max-h-[550px] max-lg:h-auto mb-1 mx-auto"
        :src="`https://back.ykatrin.ru/images/${item.imgPanorama}`"
      />
    </div>
    <SkeletonSwiper v-else />
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, VNodeRef } from 'vue'
import { ChevronLeft } from 'lucide-vue-next'
import { useEventListener } from '@vueuse/core'
import { useStore } from 'vuex'
import { useScrollHook } from '@/use/useScrollHook'
import { PostsInterface } from './dto'
import SkeletonSwiper from './SkeletonSwiper.vue'
import axios from 'axios'

export default defineComponent({
  setup() {
    const select = ref(0)
    const store = useStore()
    const itemRef = ref<VNodeRef | null>(null)
    const items = ref<PostsInterface[]>([])
    const loading = ref(true)

    onMounted(async () => {
      useEventListener('scroll', () => {
        useScrollHook(itemRef, store, -1)
      })
      setInterval(() => {
        if (select.value === items.value.length - 1) select.value = 0
        else select.value++
      }, 5000)
      const { data } = await axios.get('https://back.ykatrin.ru/api/getPosts')
      loading.value = false
      items.value = data
    })

    return {
      select,
      itemRef,
      items,
      loading,
    }
  },
  components: {
    ChevronLeft,
    SkeletonSwiper,
  },
})
</script>
