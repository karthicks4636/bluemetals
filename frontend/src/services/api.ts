import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    role?: string;
  }) => api.post('/auth/register', userData),
};

// Products API
export const productsAPI = {
  getAll: (lat?: number, lng?: number) => {
    const params = lat && lng ? { lat, lng } : {};
    return api.get('/products', { params });
  },
  
  getById: (id: string) => api.get(`/products/${id}`),
};

// Cart API
export const cartAPI = {
  get: () => api.get('/carts'),
  
  addItem: (item: { productId: string; quantity: number; price: number }) =>
    api.post('/carts/items', item),
  
  updateItem: (itemId: string, data: { quantity: number }) =>
    api.put(`/carts/items/${itemId}`, data),
  
  removeItem: (itemId: string) => api.delete(`/carts/items/${itemId}`),
};

// Orders API
export const ordersAPI = {
  getAll: () => api.get('/orders'),
  
  getById: (id: string) => api.get(`/orders/${id}`),
  
  create: (orderData: {
    items: Array<{ productId: string; quantity: number; price: number }>;
    supplierId: string;
    deliveryAddress: string;
    deliveryLat: number;
    deliveryLng: number;
    notes?: string;
  }) => api.post('/orders', orderData),
  
  updateStatus: (id: string, status: string) =>
    api.put(`/orders/${id}/status`, { status }),
};

// Payments API
export const paymentsAPI = {
  createOrder: (orderData: { amount: number; orderId: string }) =>
    api.post('/payments/create-order', orderData),
  
  verifyPayment: (paymentData: {
    orderId: string;
    razorpayPaymentId: string;
    razorpayOrderId: string;
    razorpaySignature: string;
  }) => api.post('/payments/verify', paymentData),
};

// Suppliers API
export const suppliersAPI = {
  getAll: () => api.get('/suppliers'),
  
  register: (supplierData: {
    businessName: string;
    gstNumber?: string;
    address: string;
    latitude: number;
    longitude: number;
  }) => api.post('/suppliers/register', supplierData),
  
  getProfile: () => api.get('/suppliers/profile'),
  
  getProducts: () => api.get('/suppliers/products'),
  
  addProduct: (productData: {
    productId: string;
    price: number;
    availability: number;
  }) => api.post('/suppliers/products', productData),
  
  updateProduct: (id: string, updateData: {
    price?: number;
    availability?: number;
    isActive?: boolean;
  }) => api.put(`/suppliers/products/${id}`, updateData),
  
  deleteProduct: (id: string) => api.delete(`/suppliers/products/${id}`),
};