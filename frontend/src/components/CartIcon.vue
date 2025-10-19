<template>
  <div class="cart-icon">
    <router-link to="/cart" class="cart-link">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <span v-if="itemCount > 0" class="cart-badge">{{ itemCount }}</span>
    </router-link>
  </div>
</template>

<script>
import { computed } from 'vue';
import cartStore from '../store/cart';

export default {
  name: 'CartIcon',
  setup() {
    const itemCount = computed(() => cartStore.getItemCount());
    
    return {
      itemCount,
    };
  },
};
</script>

<style scoped>
.cart-icon {
  position: relative;
  display: inline-block;
}

.cart-link {
  display: flex;
  align-items: center;
  color: #333;
  text-decoration: none;
  padding: 8px;
  position: relative;
}

.cart-link:hover {
  color: #007bff;
}

.cart-badge {
  position: absolute;
  top: 0;
  right: 0;
  background-color: #dc3545;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  font-weight: bold;
  min-width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
