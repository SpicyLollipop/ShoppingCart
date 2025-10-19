<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="getImageUrl(product.image)" :alt="product.name" />
    </div>
    <div class="product-info">
      <h3>{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-footer">
        <span class="product-price">${{ product.price }}</span>
        <span class="product-stock">Stock: {{ product.stock }}</span>
      </div>
      <button 
        @click="addToCart" 
        class="btn-add-cart"
        :disabled="product.stock === 0"
      >
        {{ product.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
      </button>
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
import cartStore from '../store/cart';
import Modal from './Modal.vue';
import { useModal } from '../composables/useModal';

export default {
  name: 'ProductCard',
  components: {
    Modal,
  },
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  setup(props) {
    const modal = useModal();

    /**
     * Add product to cart with confirmation
     * Follows Single Responsibility Principle
     */
    const addToCart = async () => {
      if (props.product.stock > 0) {
        cartStore.addItem(props.product, 1);
        await modal.showAlert({
          title: 'Added to Cart',
          message: `${props.product.name} has been added to your cart!`,
          variant: 'success',
        });
      }
    };

    /**
     * Get full image URL from backend
     * Follows Single Responsibility Principle
     */
    const getImageUrl = (imagePath) => {
      // Return the image path from Laravel backend public folder
      return `http://localhost:8000/${imagePath}`;
    };

    return {
      modal,
      addToCart,
      getImageUrl,
    };
  },
};
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.product-image {
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
}

.product-info {
  margin-top: 12px;
}

.product-info h3 {
  font-size: 18px;
  margin: 0 0 8px 0;
  color: #333;
}

.product-description {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px 0;
  line-height: 1.4;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.product-price {
  font-size: 20px;
  font-weight: bold;
  color: #007bff;
}

.product-stock {
  font-size: 14px;
  color: #666;
}

.btn-add-cart {
  width: 100%;
  padding: 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: background-color 0.2s;
}

.btn-add-cart:hover:not(:disabled) {
  background-color: #218838;
}

.btn-add-cart:disabled {
  background-color: #6c757d;
  cursor: not-allowed;
}
</style>
