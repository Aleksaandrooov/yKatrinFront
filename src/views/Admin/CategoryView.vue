<template>
  <CategoryInput @update-category="fetchCategoryItems" />
  <ul class="mt-3 flex flex-col gap-2">
    <li v-if="!loading" v-for="item in categoryItems" :key="item.id" class="flex">
      <div class="rounded-l-3xl bg-gray-100 py-3 px-4 flex-1">
        <h2>{{ item.name }}</h2>
        <span class="text-sm text-neutral-500">{{ item.description }}</span>
      </div>
      <Button
        @click="deleteCategory(item.id)"
        severity="danger"
        class="!rounded-l-none !rounded-r-3xl"
        ><XIcon
      /></Button>
    </li>
    <Skeleton v-else v-for="(_, i) in 4" :key="i" class="!h-16 w-full !rounded-3xl" />
  </ul>
</template>
<script lang="ts">
import axios from 'axios'
import CategoryInput from '@/components/Admin/Category/CategoryInput.vue'
import { categoryInterface } from '@/components/Header/dto'
import { XIcon } from 'lucide-vue-next'
import { Button, Skeleton } from 'primevue'
import { defineComponent, onMounted, ref } from 'vue'
import { fetchCategory } from '@/use/fetchCategory'

export default defineComponent({
  setup() {
    const categoryItems = ref<categoryInterface[]>([])
    const loading = ref(true)

    const deleteCategory = async (id: number) => {
      await axios
        .delete('https://back.ykatrin.ru/api/admin/categoryDelete/' + id)
        .then(() => fetchCategoryItems())
    }

    const fetchCategoryItems = () => fetchCategory(loading, categoryItems)

    onMounted(() => {
      fetchCategoryItems()
    })

    return {
      fetchCategoryItems,
      categoryItems,
      deleteCategory,
      loading,
    }
  },
  components: {
    CategoryInput,
    Skeleton,
    Button,
    XIcon,
  },
})
</script>
