<template>
  <TheContainer class="!max-w-[1024px] sticky top-4 mt-4 shrink-0 z-50 flex justify-center"
    ><div
      class="backdrop-blur-md bg-white/60 px-6 justify-between w-full h-14 flex max-md:gap-5 items-center rounded-full"
      ref="container"
    >
      <div class="overflow-hidden flex-1">
        <div class="flex items-center gap-2 cursor-pointer w-min group" @click="windowScrollTo(-1)">
          <CakeIcon
            strokeWidth="1.5"
            class="shrink-0 group-hover:text-purple-700 transition-all"
            :style="{
              color: selectValue.id === -1 ? 'rgb(126 34 206 / var(--tw-text-opacity, 1))' : '',
            }"
          />
          <router-link to="/">
            <h1 v-if="!scroll">уКатрин</h1>
          </router-link>
        </div>
      </div>
      <HeaderGroupItems @scrollTo="scrollTo" :select="selectValue" :scroll="scroll" v-if="media" />
      <div class="overflow-hidden flex-1 flex justify-end">
        <div
          class="flex justify-end items-center gap-2 cursor-pointer group w-min"
          @click="windowScrollTo(1)"
        >
          <h2 v-if="!scroll">Контакты</h2>
          <MessageCircle
            :size="20"
            strokeWidth="1.5"
            class="shrink-0 group-hover:text-purple-700 transition-all"
            :style="{
              color: selectValue.id === -3 ? 'rgb(126 34 206 / var(--tw-text-opacity, 1))' : '',
            }"
          />
        </div>
      </div>
    </div>
  </TheContainer>
</template>

<script lang="ts">
import TheContainer from '../TheContainer.vue'
import HeaderGroupItems from './HeaderGroupItems.vue'
import { computed, defineComponent, ref, VNodeRef, watch } from 'vue'
import { MessageCircle, CakeIcon } from 'lucide-vue-next'
import { useEventListener, useMediaQuery } from '@vueuse/core'
import { gsap } from 'gsap'
import { useStore } from 'vuex'

export default defineComponent({
  setup() {
    const store = useStore()
    const scroll = ref(false)
    const container = ref<VNodeRef | null>(null)

    const media = useMediaQuery('(min-width: 768px)')

    useEventListener('scroll', () => {
      scroll.value = window.scrollY > 10
    })

    watch(scroll, () => {
      gsap.to(container.value, {
        width: scroll.value ? 'auto' : '100%',
        boxShadow: scroll.value
          ? '0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)'
          : '',
        duration: 0.3,
      })
    })

    return {
      scroll,
      media,
      container,
      selectValue: computed(() => store.getters['categoryModule/getSelect']),
      scrollTo: (id: number) => {
        store.commit('categoryModule/setSelect', { id, type: 'scroll' })
      },
      windowScrollTo: (id: number) => {
        window.scrollTo({
          top: id === -1 ? 1 : document.documentElement.scrollHeight,
          behavior: 'smooth',
        })
      },
    }
  },
  components: {
    TheContainer,
    MessageCircle,
    CakeIcon,
    HeaderGroupItems,
  },
})
</script>
