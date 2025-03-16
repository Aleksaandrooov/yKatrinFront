import axios from 'axios'
import { GenericObject } from 'vee-validate'
import { Ref } from 'vue'

export const postProduct = async (data: GenericObject, image: Ref, images: Ref) => {
  const formData = new FormData()
  formData.append('category', data.category)
  formData.append('title', data.title)
  formData.append('Calories', data.Calories || '')
  formData.append('description', data.description || '')
  formData.append('image', image.value)
  images.value.forEach((file: File) => {
    formData.append('images', file)
  })

  await axios.post('https://back.ykatrin.ru/api/admin/postProduct', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
