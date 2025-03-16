<template>
  <div>
    <form @submit.prevent="onSubmit" class="flex flex-col gap-2">
      <TheFormInput v-model="nValue" :error="nError" name="name" label="Название" />
      <TheFormInput v-model="dValue" :error="dError" name="description" label="Описание" />
      <TheFormInput v-model="tValue" :error="tError" name="tags" label="Теги" />
      <ImageFile :key="String(image)" @upload="(t) => (image = t)" :image="image" />
      <div class="flex gap-2">
        <Button :disabled="isSubmitting" type="submit" class="flex-1">Добавить</Button>
        <ModalDelete :posts="posts" @fetch="fetchPosts" />
      </div>
    </form>
  </div>
</template>
<script lang="ts">
import ImageFile from '@/components/Admin/Posts/ImageFile.vue'
import SwiperPreview from '@/components/Home/SwiperPreview.vue'
import { useHookFormPosts } from '@/use/useHookFormPosts'
import { Button } from 'primevue'
import { defineComponent, onMounted, ref } from 'vue'
import { useForm } from 'vee-validate'
import ModalDelete from '@/components/Admin/Posts/ModalDelete.vue'
import axios from 'axios'
import TheFormInput from '@/components/TheFormInput.vue'

export default defineComponent({
  setup() {
    const image = ref<File | null>(null)
    const posts = ref([])
    const { handleSubmit, isSubmitting, resetForm } = useForm()

    const onSubmit = handleSubmit(async (data) => {
      if (image.value) {
        const formData = new FormData()
        formData.append('name', data.name)
        formData.append('description', data.description || '')
        formData.append('tags', data.tags || [])
        formData.append('image', image.value)

        await axios.post('https://back.ykatrin.ru/api/admin/postsAdd', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        resetForm()
        image.value = null
        fetchPosts()
      }
    })

    const fetchPosts = async () => {
      const { data } = await axios.get('https://back.ykatrin.ru/api/getPosts')
      posts.value = data
    }

    onMounted(() => {
      fetchPosts()
    })

    return {
      ...useHookFormPosts(),
      isSubmitting,
      fetchPosts,
      onSubmit,
      image,
      posts,
    }
  },
  components: {
    ImageFile,
    Button,
    SwiperPreview,
    TheFormInput,
    ModalDelete,
  },
})
</script>
