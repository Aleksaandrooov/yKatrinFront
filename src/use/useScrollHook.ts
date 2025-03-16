import type { Ref } from 'vue'
import { Store } from 'vuex'

export const useScrollHook = (ref: Ref<any, any>, store: Store<any>, id: number) => {
  const rect = ref.value.getBoundingClientRect()
  const centerY = window.innerHeight / 2
  if (rect.top <= centerY && rect.bottom >= centerY) {
    store.commit('categoryModule/setSelect', { id })
  }
}
