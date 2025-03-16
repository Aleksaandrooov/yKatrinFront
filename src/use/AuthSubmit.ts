import { GenericObject } from 'vee-validate'
import { Ref } from 'vue'
import { Router } from 'vue-router'
import { Store } from 'vuex'

export const AuthSubmit = async (
  value: GenericObject,
  errorQuntity: Ref,
  error: Ref,
  router: Router,
  store: Store<any>,
) => {
  try {
    await store.dispatch('authModule/login', value)

    errorQuntity.value = 0
    router.push('/admin')
  } catch (err) {
    if (err instanceof Error) {
      error.value = err.message
      if (errorQuntity.value >= 2) {
        const blocked = await store.dispatch('authModule/loginIsBlocked')
        errorQuntity.value = 0
        error.value = blocked
      } else if (err.message !== 'Множество попыток входа, попробуйте позже') {
        errorQuntity.value++
      }
    }
  }
}
