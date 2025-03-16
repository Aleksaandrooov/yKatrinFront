import { ActionContext } from 'vuex'
import { stateInterface } from './dto'
import axios, { AxiosError } from 'axios'
import Cookies from 'js-cookie'

export default {
  namespaced: true,
  state: () => ({
    token: Cookies.get('jwt-token'),
  }),
  getters: {
    getToken(state: stateInterface) {
      return state.token
    },
    getAuthCheck(_: unknown, getters: { getToken: string }) {
      return !!getters.getToken
    },
  },
  mutations: {
    setToken(state: stateInterface, payload: string) {
      state.token = payload
      Cookies.set('jwt-token', payload, {
        expires: 7,
      })
    },
  },
  actions: {
    async login(
      { commit }: ActionContext<stateInterface, unknown>,
      payload: { login: string; password: string },
    ) {
      try {
        const { data: ip } = await axios.get('https://api.ipify.org?format=json')
        const { data } = await axios.post('https://back.ykatrin.ru/api/auth/login', {
          ...payload,
          ...ip,
        })
        commit('setToken', data)
      } catch (error) {
        if (error instanceof AxiosError) {
          throw new Error(error.response?.data.message)
        }
      }
    },
    async checkAuth({ getters }: ActionContext<stateInterface, unknown>) {
      if (getters.getToken)
        try {
          const { data } = await axios.post('https://back.ykatrin.ru/api/auth/check', {
            cookieJWT: getters.getToken,
          })

          return !!data.message
        } catch (e) {
          console.log(e)
          return false
        }
      else return false
    },
    async loginIsBlocked() {
      const { data: ip } = await axios.get('https://api.ipify.org?format=json')
      const { data } = await axios.post('https://back.ykatrin.ru/api/auth/isBlocked', {
        ...ip,
      })

      return data.message
    },
  },
}
