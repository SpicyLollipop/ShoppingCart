<template>
  <div class="catalogue">
    <h1>Products</h1>
    
    <!-- Search Bar -->
    <div class="search-bar">
      <input
        v-model="searchQuery"
        @input="searchProducts"
        type="text"
        placeholder="Search products..."
        class="search-input"
      />
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading">Loading products...</div>

    <!-- Products Grid -->
    <div v-else-if="products.length > 0" class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Empty State -->
    <div v-else class="empty-state">
      <p>No products found.</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import ProductCard from '../components/ProductCard.vue';
import api from '../services/api';

export default {
  name: 'Catalogue',
  components: {
    ProductCard,
  },
  setup() {
    const products = ref([]);
    const loading = ref(true);
    const searchQuery = ref('');

    const fetchProducts = async (search = '') => {
      try {
        loading.value = true;
        const response = await api.getProducts(search);
        products.value = response.data;
      } catch (error) {
        console.error('Error fetching products:', error);
        alert('Failed to load products');
      } finally {
        loading.value = false;
      }
    };

    const searchProducts = () => {
      fetchProducts(searchQuery.value);
    };

    onMounted(() => {
      fetchProducts();
    });

    return {
      products,
      loading,
      searchQuery,
      searchProducts,
    };
  },
};
</script>

<style scoped>
.catalogue {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.search-bar {
  margin-bottom: 30px;
}

.search-input {
  width: 100%;
  padding: 12px 20px;
  font-size: 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #007bff;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: #999;
  font-size: 18px;
}
</style>
