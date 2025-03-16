import { stateInterface } from './dto'

export default {
  namespaced: true,
  state: <stateInterface>{
    select: {
      id: -1,
      type: '',
    },
  },
  getters: {
    getSelect(state: stateInterface) {
      return state.select
    },
  },
  mutations: {
    setSelect(state: stateInterface, props: { id: number | undefined; type?: 'scroll' }) {
      state.select.id = props.id
      state.select.type = props.type || ''
    },
  },
}
