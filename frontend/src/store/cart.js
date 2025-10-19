import { reactive } from 'vue';

const cartStore = reactive({
  items: [],
  
  // Load cart from localStorage
  loadCart() {
    const saved = localStorage.getItem('cart');
    if (saved) {
      this.items = JSON.parse(saved);
    }
  },
  
  // Save cart to localStorage
  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  },
  
  // Add item to cart
  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        product,
        quantity,
      });
    }
    
    this.saveCart();
  },
  
  // Update item quantity
  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.saveCart();
      }
    }
  },
  
  // Remove item from cart
  removeItem(productId) {
    this.items = this.items.filter(item => item.product.id !== productId);
    this.saveCart();
  },
  
  // Clear cart
  clearCart() {
    this.items = [];
    this.saveCart();
  },
  
  // Get cart total
  getTotal() {
    return this.items.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  },
  
  // Get total items count
  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  },
});

// Load cart on initialization
cartStore.loadCart();

export default cartStore;
