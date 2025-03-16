<template>
  <div>
    <form @submit.prevent="onSubmit" class="flex flex-col gap-2">
      <div class="">
        <Select
          class="!rounded-xl w-full"
          :placeholder="loading ? 'Загрузка...' : 'Категория'"
          :options="categoryItems"
          optionLabel="name"
          option-value="id"
          :loading="loading"
          v-model="categoryValue"
        />
        <Message v-if="categoryError" severity="error" size="small" variant="simple" class="ml-2">
          {{ categoryError }}
        </Message>
      </div>
      <TheFormInput v-model="tValue" :error="tError" name="title" label="Название" />
      <TheFormInput v-model="cValue" :error="cError" name="calories" label="Калории" />
      <TheFormInput v-model="dValue" :error="dError" name="description" label="Описание" />
      <ImagePerView :error="error" :image="image" @setImage="(img) => (image = img)" />
      <Images
        :error="error"
        :image="images"
        @setImage="(img) => images.push(img)"
        @clearImage="images = []"
      />
      <div class="flex gap-2">
        <Button :disabled="isSubmitting" type="submit" class="flex-1 !rounded-xl">Добавить</Button>
        <ModalDelete @fetch="fetchProducts" :products="products" />
      </div>
    </form>
  </div>
</template>
<script lang="ts">
import ImagePerView from '@/components/Admin/Products/ImagePerView.vue'
import TheFormInput from '@/components/TheFormInput.vue'
import Images from '@/components/Admin/Products/Images.vue'
import { categoryInterface } from '@/components/Header/dto'
import { fetchCategory } from '@/use/fetchCategory'
import { useHookFormProducts } from '@/use/useHookFormProducts'
import { Button, Message, Select } from 'primevue'
import { useForm } from 'vee-validate'
import { defineComponent, onMounted, ref } from 'vue'
import { postProduct } from '@/use/postProduct'
import ModalDelete from '@/components/Admin/Products/ModalDelete.vue'
import axios from 'axios'

export default defineComponent({
  setup() {
    const { handleSubmit, isSubmitting, resetForm } = useForm()
    const categoryItems = ref<categoryInterface[]>([])
    const products = ref([])
    const image = ref<File | null>(null)
    const images = ref<File[]>([])
    const loading = ref(true)
    const error = ref(false)

    const onSubmit = handleSubmit(async (data) => {
      if (!image || !images.value.length) {
        return (error.value = true)
      }

      await postProduct(data, image, images)

      resetForm()
      image.value = null
      error.value = false
      images.value = []
      fetchProducts()
    })

    const fetchProducts = async () => {
      const { data } = await axios.get('https://back.ykatrin.ru/api/admin/getProducts')
      products.value = data
    }

    onMounted(() => {
      fetchCategory(loading, categoryItems)
      fetchProducts()
    })

    return {
      ...useHookFormProducts(),
      categoryItems,
      fetchProducts,
      products,
      loading,
      isSubmitting,
      onSubmit,
      image,
      images,
      error,
    }
  },
  components: {
    ImagePerView,
    TheFormInput,
    ModalDelete,
    Message,
    Select,
    Button,
    Images,
  },
})
</script>
