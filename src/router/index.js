import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'
import VisitView from '../views/VisitView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/coffees', name: 'coffees', component: MenuView },
    { path: '/visit', name: 'visit', component: VisitView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
