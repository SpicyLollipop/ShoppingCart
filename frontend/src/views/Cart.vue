<template>
  <div class="cart">
    <h1>Shopping Cart</h1>

    <!-- Empty Cart -->
    <div v-if="cart.items.length === 0" class="empty-cart">
      <p>Your cart is empty</p>
      <router-link to="/" class="btn-continue">Continue Shopping</router-link>
    </div>

    <!-- Cart Items -->
    <div v-else class="cart-content">
      <div class="cart-items">
        <div
          v-for="item in cart.items"
          :key="item.product.id"
          class="cart-item"
        >
          <div class="item-info">
            <h3>{{ item.product.name }}</h3>
            <p class="item-price">${{ item.product.price }}</p>
          </div>
          <div class="item-actions">
            <div class="quantity-control">
              <button @click="decrementQuantity(item.product.id)" class="btn-qty">-</button>
              <input
                type="number"
                :value="item.quantity"
                @change="updateQuantity(item.product.id, $event.target.value)"
                min="1"
                class="quantity-input"
              />
              <button @click="incrementQuantity(item.product.id)" class="btn-qty">+</button>
            </div>
            <button @click="removeItem(item.product.id)" class="btn-remove">Remove</button>
          </div>
          <div class="item-total">
            ${{ (item.product.price * item.quantity).toFixed(2) }}
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <h2>Order Summary</h2>
        <div class="summary-row">
          <span>Total Items:</span>
          <span>{{ cart.getItemCount() }}</span>
        </div>
        <div class="summary-row total">
          <span>Total:</span>
          <span>${{ cart.getTotal().toFixed(2) }}</span>
        </div>

        <button @click="placeOrder" :disabled="placing" class="btn-place-order">
          {{ placing ? 'Placing Order...' : 'Place Order' }}
        </button>
      </div>
    </div>

    <!-- Modal Component -->
    <Modal
      :isOpen="modal.isOpen.value"
      :title="modal.modalConfig.value.title"
      :message="modal.modalConfig.value.message"
      :type="modal.modalConfig.value.type"
      :variant="modal.modalConfig.value.variant"
      :confirmText="modal.modalConfig.value.confirmText"
      :cancelText="modal.modalConfig.value.cancelText"
      @confirm="modal.handleConfirm"
      @cancel="modal.handleCancel"
      @close="modal.closeModal"
    />
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import cartStore from '../store/cart';
import api from '../services/api';
import Modal from '../components/Modal.vue';
import { useModal } from '../composables/useModal';

export default {
  name: 'Cart',
  components: {
    Modal,
  },
  setup() {
    const router = useRouter();
    const cart = cartStore;
    const placing = ref(false);
    const modal = useModal();

    /**
     * Update item quantity
     * Follows Single Responsibility Principle
     */
    const updateQuantity = (productId, value) => {
      const quantity = parseInt(value);
      if (quantity > 0) {
        cart.updateQuantity(productId, quantity);
      }
    };

    /**
     * Increment item quantity by 1
     */
    const incrementQuantity = (productId) => {
      const item = cart.items.find(i => i.product.id === productId);
      if (item) {
        cart.updateQuantity(productId, item.quantity + 1);
      }
    };

    /**
     * Decrement item quantity by 1
     */
    const decrementQuantity = (productId) => {
      const item = cart.items.find(i => i.product.id === productId);
      if (item && item.quantity > 1) {
        cart.updateQuantity(productId, item.quantity - 1);
      }
    };

    /**
     * Remove item from cart with confirmation
     * Follows Open/Closed Principle - uses modal for confirmation
     */
    const removeItem = async (productId) => {
      try {
        await modal.showConfirm({
          title: 'Remove Item',
          message: 'Are you sure you want to remove this item from your cart?',
          variant: 'warning',
          confirmText: 'Yes, Remove',
          cancelText: 'Cancel',
        });
        cart.removeItem(productId);
      } catch (error) {
        // User cancelled, do nothing
      }
    };

    /**
     * Place order and navigate to orders page
     * Follows Single Responsibility Principle
     */
    const placeOrder = async () => {
      try {
        placing.value = true;
        
        const orderData = {
          items: cart.items.map(item => ({
            product_id: item.product.id,
            quantity: item.quantity,
          })),
        };

        await api.createOrder(orderData);
        
        cart.clearCart();
        
        await modal.showAlert({
          title: 'Success',
          message: 'Order placed successfully!',
          variant: 'success',
        });
        
        router.push('/orders');
      } catch (error) {
        console.error('Error placing order:', error);
        await modal.showAlert({
          title: 'Error',
          message: `Failed to place order: ${error.response?.data?.message || error.message}`,
          variant: 'danger',
        });
      } finally {
        placing.value = false;
      }
    };

    return {
      cart,
      placing,
      modal,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      removeItem,
      placeOrder,
    };
  },
};
</script>

<style scoped>
.cart {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-cart p {
  font-size: 20px;
  color: #999;
  margin-bottom: 20px;
}

.btn-continue {
  display: inline-block;
  padding: 12px 24px;
  background-color: #007bff;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
}

.btn-continue:hover {
  background-color: #0056b3;
}

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 30px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 16px;
  align-items: center;
  padding: 20px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.item-info h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.item-price {
  color: #007bff;
  font-weight: bold;
  margin: 0;
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-qty {
  width: 32px;
  height: 32px;
  border: 1px solid #ddd;
  background-color: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
}

.btn-qty:hover {
  background-color: #f5f5f5;
}

.quantity-input {
  width: 60px;
  padding: 6px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.btn-remove {
  padding: 6px 12px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-remove:hover {
  background-color: #c82333;
}

.item-total {
  text-align: right;
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.cart-summary {
  background-color: white;
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 8px;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.cart-summary h2 {
  margin: 0 0 20px 0;
  color: #333;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.summary-row.total {
  font-size: 20px;
  font-weight: bold;
  border-bottom: none;
  padding-top: 16px;
  color: #333;
}

.btn-place-order {
  width: 100%;
  padding: 14px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
}

.btn-place-order:hover:not(:disabled) {
  background-color: #218838;
}

.btn-place-order:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 1fr;
  }
}
</style>
