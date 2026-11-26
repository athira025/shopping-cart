
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    favourites: [],
    orders: []
  },

  reducers: {

    addToCart: (state, action) => {
      const existing = state.items.find(
        item => item.id === action.payload.id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        item => item.id !== action.payload
      );
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (item) item.quantity += 1;
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        item => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    toggleFavourite: (state, action) => {
      const exists = state.favourites.find(
        item => item.id === action.payload.id
      );

      if (exists) {
        state.favourites = state.favourites.filter(
          item => item.id !== action.payload.id
        );
      } else {
        state.favourites.push(action.payload);
      }
    },

    clearCart: (state) => {
      state.items = [];
    },

    placeOrder: (state, action) => {
      if (state.items.length === 0) return;

      const total = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      state.orders.unshift({
        id: action.payload.id,
        placedAt: action.payload.placedAt,
        items: state.items.map(item => ({ ...item })),
        total
      });
      state.items = [];
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  toggleFavourite,
  clearCart,
  placeOrder
} = cartSlice.actions;

export default cartSlice.reducer;
