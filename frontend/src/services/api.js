import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  // Products
  getProducts(search = '') {
    return api.get('/products', { params: { search } });
  },
  
  getProduct(id) {
    return api.get(`/products/${id}`);
  },

  // Cart
  validateCart(items) {
    return api.post('/cart/validate', { items });
  },

  // Orders
  getOrders() {
    return api.get('/orders');
  },

  getOrder(id) {
    return api.get(`/orders/${id}`);
  },

  createOrder(orderData) {
    return api.post('/orders', orderData);
  },

  updateOrderStatus(id, status) {
    return api.put(`/orders/${id}`, { status });
  },

  deleteOrder(id) {
    return api.delete(`/orders/${id}`);
  },
};
