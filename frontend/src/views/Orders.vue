<template>
  <div class="orders">
    <h1>Order List</h1>

    <!-- Loading State -->
    <div v-if="loading" class="loading">Loading orders...</div>

    <!-- Orders List -->
    <div v-else-if="orders.length > 0" class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <div>
            <h3>Order #{{ order.id }}</h3>
            <p class="order-date">{{ formatDate(order.created_at) }}</p>
          </div>
          <div class="order-status">
            <span class="status-badge" :class="'status-' + order.status">
              {{ order.status.charAt(0).toUpperCase() + order.status.slice(1) }}
            </span>
          </div>
        </div>

        <div class="order-info">
          <p><strong>Total Amount:</strong> ${{ order.total_amount }}</p>
        </div>

        <div class="order-items">
          <h4>Items:</h4>
          <ul>
            <li v-for="item in order.order_items" :key="item.id">
              {{ item.product.name }} - 
              Qty: {{ item.quantity }} × ${{ item.price }} = 
              <strong>${{ (item.quantity * item.price).toFixed(2) }}</strong>
            </li>
          </ul>
        </div>

        <div v-if="order.status !== 'processing' && order.status !== 'completed' && order.status !== 'cancelled'" class="order-actions">
          <button @click="cancelOrder(order.id)" class="btn-cancel-order">
            Cancel Order
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="empty-state">
      <p>No orders found.</p>
      <router-link to="/" class="btn-continue">Start Shopping</router-link>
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
import { ref, onMounted } from 'vue';
import api from '../services/api';
import Modal from '../components/Modal.vue';
import { useModal } from '../composables/useModal';

export default {
  name: 'Orders',
  components: {
    Modal,
  },
  setup() {
    const orders = ref([]);
    const loading = ref(true);
    const modal = useModal();

    /**
     * Fetch all orders from API
     * Follows Single Responsibility Principle
     */
    const fetchOrders = async () => {
      try {
        loading.value = true;
        const response = await api.getOrders();
        orders.value = response.data;
      } catch (error) {
        console.error('Error fetching orders:', error);
        await modal.showAlert({
          title: 'Error',
          message: 'Failed to load orders. Please try again.',
          variant: 'danger',
        });
      } finally {
        loading.value = false;
      }
    };

    /**
     * Cancel an order with confirmation
     * Follows Open/Closed Principle - uses modal composable for UI logic
     */
    const cancelOrder = async (orderId) => {
      try {
        // Show confirmation modal
        await modal.showConfirm({
          title: 'Cancel Order',
          message: 'Are you sure you want to cancel this order? This action cannot be undone.',
          variant: 'danger',
          confirmText: 'Yes, Cancel Order',
          cancelText: 'No, Keep Order',
        });

        // User confirmed, proceed with cancellation
        await api.updateOrderStatus(orderId, 'cancelled');
        
        // Update local state
        const order = orders.value.find(o => o.id === orderId);
        if (order) {
          order.status = 'cancelled';
        }

        // Show success message
        await modal.showAlert({
          title: 'Success',
          message: 'Order cancelled successfully!',
          variant: 'success',
        });
      } catch (error) {
        // User cancelled or API error occurred
        if (error !== false) { // false means user clicked cancel
          console.error('Error cancelling order:', error);
          await modal.showAlert({
            title: 'Error',
            message: `Failed to cancel order: ${error.response?.data?.message || error.message}`,
            variant: 'danger',
          });
        }
      }
    };

    /**
     * Format date for display
     * Follows Single Responsibility Principle
     */
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    };

    onMounted(() => {
      fetchOrders();
    });

    return {
      orders,
      loading,
      modal,
      cancelOrder,
      formatDate,
    };
  },
};
</script>

<style scoped>
.orders {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 2px solid #eee;
}

.order-header h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.order-date {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.order-status {
  text-align: right;
}

.status-badge {
  display: inline-block;
  padding: 8px 16px;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
}

.status-pending {
  border-color: #ffc107;
  background-color: #fff3cd;
  color: #856404;
}

.status-processing {
  border-color: #17a2b8;
  background-color: #d1ecf1;
  color: #0c5460;
}

.status-completed {
  border-color: #28a745;
  background-color: #d4edda;
  color: #155724;
}

.status-cancelled {
  border-color: #dc3545;
  background-color: #f8d7da;
  color: #721c24;
}

.order-info {
  margin-bottom: 16px;
}

.order-info p {
  margin: 8px 0;
  color: #555;
}

.order-items {
  margin-top: 16px;
}

.order-items h4 {
  margin: 0 0 12px 0;
  color: #333;
}

.order-items ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.order-items li {
  padding: 8px;
  background-color: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 8px;
  color: #555;
}

.order-actions {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
  text-align: right;
}

.btn-cancel-order {
  padding: 10px 20px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-cancel-order:hover {
  background-color: #c82333;
}

.btn-cancel-order:active {
  background-color: #bd2130;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-state p {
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
</style>
