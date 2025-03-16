import { useField } from 'vee-validate'
import { Ref } from 'vue'
import * as yup from 'yup'

export const useHookFormProducts = () => {
  const { value: categoryValue, errorMessage: categoryError } = useField(
    'category',
    yup.string().required('Выберите категорию'),
  )

  const { value: tValue, errorMessage: tError } = useField(
    'title',
    yup
      .string()
      .trim()
      .required('Заполните поле')
      .min(2, 'Название должно содержать не менее 2 символов')
      .max(25, 'Название должно содержать не более 25 символов'),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }

  const { value: cValue, errorMessage: cError } = useField('Calories', yup.string().optional()) as {
    value: Ref<string>
    errorMessage: Ref<string | null>
  }

  const { value: dValue, errorMessage: dError } = useField(
    'description',
    yup.string().optional(),
  ) as { value: Ref<string>; errorMessage: Ref<string | null> }

  return {
    categoryValue,
    categoryError,
    tValue,
    tError,
    cValue,
    cError,
    dError,
    dValue,
  }
}
