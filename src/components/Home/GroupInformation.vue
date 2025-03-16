<template>
  <div class="flex gap-5 max-lg:flex-col" ref="itemRef">
    <div
      class="p-5 flex flex-col h-[700px] max-lg:min-h-[400px] items-center justify-center text-center flex-1 bg-purple-50 rounded-2xl"
    >
      <span class="text-accent">#твой тег</span>
      <div class="my-auto">
        <h2 class="text-4xl font-bold mb-1 max-md:text-2xl">
          МОЯ МИССИЯ - СДЕЛАТЬ ВАШЕ СОБЫТИЕ ОСОБЕННЫМ!
        </h2>
        <span class="text-accent font-light"
          >Мои десерты доступны каждому, имеют фиксированную стоимость.</span
        >
      </div>
    </div>
    <ul
      class="flex-1 h-[700px] max-md:h-[600px] grid grid-cols-2 max-sm:grid-cols-1 gap-3 relative"
    >
      <li
        v-for="item in items"
        class="flex justify-center flex-col gap-5 p-3 items-center rounded-2xl z-10 bg-gray-100/30 shadow-sm text-center"
      >
        <div
          class="w-[120px] max-md:w-[80px] h-[120px] max-md:p-5 max-md:h-[80px] bg-purple-50 shadow-md rounded-full flex justify-center items-center p-8"
        >
          <component :is="item.svg" class="size-full" strokeWidth="1.25" />
        </div>
        <h2 class="font-light h-[100px] max-sm:text-sm">
          {{ item.name }}
        </h2>
      </li>
      <div
        style="box-shadow: 0px 0px 150px 150px rgb(233 213 255 / var(--tw-bg-opacity, 0.5))"
        class="absolute w-[50px] h-[50px] bg-purple-200 blur-3xl translate-x-1/2 left-1/2 translate-y-1/2 top-1/2 rounded-full"
      ></div>
    </ul>
  </div>
</template>
<script lang="ts">
import { useScrollHook } from '@/use/useScrollHook'
import { useEventListener } from '@vueuse/core'
import { CakeSlice, ChefHat, Cookie, Dessert } from 'lucide-vue-next'
import { computed, defineComponent, ref, VNodeRef, watch } from 'vue'
import { useStore } from 'vuex'

export default defineComponent({
  setup() {
    const store = useStore()
    const itemRef = ref<VNodeRef | null>(null)
    const selectValue = computed(() => store.getters['categoryModule/getSelect'])

    useEventListener('scroll', () => {
      useScrollHook(itemRef, store, -2)
    })

    watch(selectValue.value, () => {
      if (selectValue.value.type === 'scroll' && selectValue.value.id === -2) {
        const timeOut = setTimeout(() => {
          itemRef.value?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          })
          store.commit('categoryModule/setSelect', { id: -2, type: '' })
        })

        return () => clearTimeout(timeOut)
      }
    })

    return {
      itemRef,
      items: [
        {
          svg: Dessert,
          name: 'Почти все из наших десертов и тортов разработаны и созданны эксклюзивно для нашей кондитерской',
        },
        {
          svg: CakeSlice,
          name: 'Каждое печенье, торт, эклер или пирожное изготовлены вручную, с особым вниманием к деталям',
        },
        {
          svg: Cookie,
          name: 'Не просто десерты, а маленькие шедевры, что отражают тонкости вкуса, поражают изысканной текстурой',
        },
        {
          svg: ChefHat,
          name: 'Всегда с улыбкой и готовностью помочь, наша команда предложит вам лучший выбор и оперативно оформит ваш заказ',
        },
      ],
    }
  },
  components: {
    CakeSlice,
  },
})
</script>
