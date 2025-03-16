import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import store from '@/store'
import HomeView from '../views/HomeView.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/auth',
    name: 'auth',
    component: () => import('@/views/AuthView.vue'),
    meta: {
      disabled: true,
    },
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminView.vue'),
    meta: {
      auth: true,
    },
    children: [
      { path: '', name: 'categorys', component: () => import('@/views/Admin/CategoryView.vue') },
      { path: 'posts', name: 'posts', component: () => import('@/views/Admin/PostsView.vue') },
      {
        path: 'products',
        name: 'products',
        component: () => import('@/views/Admin/ProductsView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
})

router.beforeEach(async (to, _, next) => {
  if (to.meta.auth || to.meta.disabled) {
    store.commit('setLoading', true)
    const check = await store.dispatch('authModule/checkAuth')
    if (to.meta.auth) {
      if (check) {
        next()
      } else {
        next('/auth')
      }
    } else if (to.meta.disabled) {
      if (!check) {
        next()
      } else {
        next('/admin')
      }
    } else {
      next()
    }
  } else {
    next()
  }
})

router.afterEach(async () => {
  store.commit('setLoading', false)
})

export default router
