import { AlignJustify, MessageCircle, Cookie } from 'lucide-vue-next'

export const navigationMenuItems = [
  {
    id: 1,
    title: 'Категории',
    path: '/admin',
    icon: AlignJustify,
  },
  {
    id: 2,
    title: 'Создание постов',
    path: '/admin/posts',
    icon: MessageCircle,
  },
  {
    id: 3,
    title: 'Кондитерские изделия',
    path: '/admin/products',
    icon: Cookie,
  },
]
