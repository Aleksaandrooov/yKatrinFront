import axios from 'axios'
import { Ref } from 'vue'

export const fetchCategory = async (loading: Ref, categoryItems: Ref) => {
  const { data } = await axios.get('https://back.ykatrin.ru/api/getCategory')

  loading.value = false
  categoryItems.value = data
}
