import axios from 'axios';

// Create an axios instance with default config
const API = axios.create({
  baseURL: process.env.NODE_ENV === 'production' 
    ? '/api' 
    : 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth services
export const authService = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
  getCurrentUser: () => API.get('/auth/me'),
};

// Flight services
export const flightService = {
  searchFlights: (params) => API.get('/flights/search', { params }),
  getFlightById: (id) => API.get(`/flights/${id}`),
  bookFlight: (bookingData) => API.post('/bookings/flights', bookingData),
};

// Room services
export const roomService = {
  searchRooms: (params) => API.get('/rooms/search', { params }),
  getRoomById: (id) => API.get(`/rooms/${id}`),
  bookRoom: (bookingData) => API.post('/bookings/rooms', bookingData),
};

// Bus services
export const busService = {
  searchBuses: (params) => API.get('/buses/search', { params }),
  getBusById: (id) => API.get(`/buses/${id}`),
  bookBus: (bookingData) => API.post('/bookings/buses', bookingData),
};

// Food services
export const foodService = {
  searchFood: (params) => API.get('/food/search', { params }),
  getFoodById: (id) => API.get(`/food/${id}`),
  orderFood: (orderData) => API.post('/bookings/food', orderData),
};

// Booking services
export const bookingService = {
  getUserBookings: () => API.get('/bookings/user'),
  getBookingById: (id) => API.get(`/bookings/${id}`),
  cancelBooking: (id) => API.delete(`/bookings/${id}`),
};

// Payment services
export const paymentService = {
  createPaymentIntent: (paymentData) => API.post('/payments/create-payment-intent', paymentData),
  confirmPayment: (paymentId, paymentData) => API.post(`/payments/${paymentId}/confirm`, paymentData),
};

export default API;
