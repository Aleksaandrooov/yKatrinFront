<template>
  <div
    ref="itemRef"
    class="grid grid-cols-4 max-md:!grid-cols-1 max-[1300px]:!grid-cols-3 gap-5 max-md:gap-1 border-b-purple-100 border-b last:border-b-0 pb-5"
    :style="`grid-template-columns: repeat(${
      (item.product.length >= 3 ? 3 : item.product.length) + 1
    }, minmax(0, 1fr))`"
  >
    <div class="p-5 my-4 max-lg:p-0 max-md:mb-0 flex justify-center items-center">
      <div class="text-center">
        <h2 class="text-4xl font-semibold mb-1 max-lg:text-2xl max-md:text-xl">{{ item.name }}</h2>
        <span class="text-neutral-400 font-light max-md:text-sm">{{ item.description }}</span>
      </div>
    </div>
    <ItemsSwiper :id="item.id" :items="item.product" />
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref, VNodeRef, watch } from 'vue'
import { useEventListener } from '@vueuse/core'
import { useStore } from 'vuex'
import { useScrollHook } from '@/use/useScrollHook'
import ItemsSwiper from './ItemsSwiper.vue'

export default defineComponent({
  props: ['item'],
  setup(props) {
    const store = useStore()
    const itemRef = ref<VNodeRef | null>(null)
    const selectValue = computed(() => store.getters['categoryModule/getSelect'])

    useEventListener('scroll', () => {
      useScrollHook(itemRef, store, props.item.id)
    })

    watch(selectValue.value, () => {
      if (selectValue.value.type === 'scroll' && selectValue.value.id === props.item.id) {
        const timeOut = setTimeout(() => {
          itemRef.value?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
          store.commit('categoryModule/setSelect', { id: selectValue.value.id, type: '' })
        })

        return () => clearTimeout(timeOut)
      }
    })

    return {
      itemRef,
    }
  },
  components: {
    ItemsSwiper,
  },
})
</script>
