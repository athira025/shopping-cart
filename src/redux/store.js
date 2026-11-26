
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const CART_STORAGE_KEY = "shopping-cart-items";
const ORDERS_STORAGE_KEY = "shopping-cart-orders";

const isStoredCartItem = item =>
  item !== null &&
  typeof item === "object" &&
  typeof item.id === "number" &&
  typeof item.name === "string" &&
  Number.isFinite(item.price) &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0;

const isStoredOrder = order =>
  order !== null &&
  typeof order === "object" &&
  typeof order.id === "string" &&
  Number.isFinite(Date.parse(order.placedAt)) &&
  Array.isArray(order.items) &&
  order.items.every(isStoredCartItem) &&
  Number.isFinite(order.total);

const loadStoredArray = (key, isValid, label) => {
  let storedValue;
  try {
    storedValue = localStorage.getItem(key);
  } catch (error) {
    console.error(`Unable to read ${label} from local storage.`, error);
    return [];
  }

  if (storedValue === null) return [];

  let values;
  try {
    values = JSON.parse(storedValue);
  } catch (error) {
    console.error(`Unable to parse ${label} from local storage.`, error);
    return [];
  }

  if (!Array.isArray(values) || !values.every(isValid)) {
    console.error(`Ignoring invalid ${label} in local storage.`);
    return [];
  }

  return values;
};

export const store = configureStore({
  reducer: {
    cart: cartReducer
  },
  preloadedState: {
    cart: {
      items: loadStoredArray(CART_STORAGE_KEY, isStoredCartItem, "cart items"),
      favourites: [],
      orders: loadStoredArray(ORDERS_STORAGE_KEY, isStoredOrder, "orders")
    }
  }
});

store.subscribe(() => {
  const { items, orders } = store.getState().cart;

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Unable to save cart items to local storage.", error);
  }

  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error("Unable to save orders to local storage.", error);
  }
});
