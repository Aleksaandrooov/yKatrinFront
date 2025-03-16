import { useField } from 'vee-validate'
import { Ref } from 'vue'
import * as yup from 'yup'

export const useHookFormAuth = () => {
  const { value: lValue, errorMessage: lError } = useField(
    'login',
    yup
      .string()
      .trim()
      .required('Заполните поле')
      .min(4, 'Имя должно содержать не менее 4 символов'),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }
  const { value: pValue, errorMessage: pError } = useField(
    'password',
    yup
      .string()
      .trim()
      .required('Заполните поле')
      .min(6, 'Пароль должно содержать не менее 6 символов'),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }
  return {
    pValue,
    lValue,
    pError,
    lError,
  }
}
