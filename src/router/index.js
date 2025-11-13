import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/login.vue'
import ChatView from '../views/chat.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', name: 'login', component: LoginView },
    { path: '/chat', name: 'chat', component: ChatView }
  ]
})

export default router
