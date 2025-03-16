import { createStore } from 'vuex'
import categoryModule from './modules/category.ts/categoryModule'
import authModule from './modules/auth.ts/authModule'

export default createStore({
  modules: {
    categoryModule,
    authModule,
  },
  state: {
    loading: false,
  },
  getters: {
    getLoading(state: { loading: boolean }) {
      return state.loading
    },
  },
  mutations: {
    setLoading(state: { loading: boolean }, bool: boolean) {
      state.loading = bool
    },
  },
})
