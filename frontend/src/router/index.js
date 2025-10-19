import { createRouter, createWebHistory } from 'vue-router';
import Catalogue from '../views/Catalogue.vue';
import Cart from '../views/Cart.vue';
import Orders from '../views/Orders.vue';

const routes = [
  {
    path: '/',
    name: 'Catalogue',
    component: Catalogue,
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
  },
  {
    path: '/orders',
    name: 'Orders',
    component: Orders,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
