import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/search',
    component: () => import('../views/SearchResultView.vue')
  },
  {
    path: '/products/:id',
    component: () => import('../views/ProductDetailsView.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('../views/NotFoundView.vue')
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
export default router