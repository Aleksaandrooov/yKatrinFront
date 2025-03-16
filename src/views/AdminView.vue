<template>
  <TheContainer class="flex max-sm:flex-col gap-5 my-10 h-full">
    <ul class="p-2 rounded-xl border h-full flex sm:flex-col gap-1 max-sm:justify-around">
      <router-link
        v-for="item in navigationMenuItems"
        #="{ isExactActive }"
        :to="item.path"
        :key="item.id"
      >
        <li
          :class="[
            'py-2 transition-all gap-3 flex justify-between hover:bg-gray-200/50 rounded-lg px-4',
            { 'bg-gray-200/50 text-purple-700': isExactActive },
          ]"
        >
          <nav class="max-md:hidden">{{ item.title }}</nav>
          <component :is="item.icon" strokeWidth="1.5" />
        </li>
      </router-link>
    </ul>
    <div class="flex-1">
      <router-view />
    </div>
  </TheContainer>
</template>
<script>
import TheContainer from '@/components/TheContainer.vue'
import { defineComponent } from 'vue'
import { AlignJustify, MessageCircle, Cookie } from 'lucide-vue-next'

export default defineComponent({
  setup() {
    return {
      navigationMenuItems: [
        {
          id: 1,
          title: 'Категории',
          path: '/admin',
          icon: AlignJustify,
        },
        {
          id: 2,
          title: 'Создание постов',
          path: '/admin/posts',
          icon: MessageCircle,
        },
        {
          id: 3,
          title: 'Кондитерские изделия',
          path: '/admin/products',
          icon: Cookie,
        },
      ],
    }
  },
  components: {
    TheContainer,
  },
})
</script>
