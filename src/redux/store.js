import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
// IMPORTANT: import from 'redux-persist/es/storage' (the native ESM build),
// NOT 'redux-persist/lib/storage' (CJS). This Vite version's bundler
// (Rolldown) double-wraps the CJS build's default export, so `storage`
// ends up as { default: { getItem, setItem, removeItem } } instead of the
// storage object itself — causing "storage.getItem is not a function" at
// runtime even though the import statement itself looks correct.
import storage from 'redux-persist/es/storage';

import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import cartReducer from './slices/cartSlice';
import wishlistReducer from './slices/wishlistSlice';
import productsReducer from './slices/productsSlice';
import categoriesReducer from './slices/categoriesSlice';
import ordersReducer from './slices/ordersSlice';
import addressesReducer from './slices/addressesSlice';
import paymentsReducer from './slices/paymentsSlice';
import profileReducer from './slices/profileSlice';
import notificationsReducer from './slices/notificationsSlice';
import checkoutReducer from './slices/checkoutSlice';

/**
 * Only auth + ui are persisted. Everything else (products, cart, orders...)
 * is re-fetched from the backend on load — persisting server-derived data
 * risks showing stale prices/stock after a refresh.
 */
const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['isAuthenticated', 'user'],
};

const uiPersistConfig = {
  key: 'ui',
  storage,
  whitelist: ['theme'],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  ui: persistReducer(uiPersistConfig, uiReducer),
  cart: cartReducer,
  wishlist: wishlistReducer,
  products: productsReducer,
  categories: categoriesReducer,
  orders: ordersReducer,
  addresses: addressesReducer,
  payments: paymentsReducer,
  profile: profileReducer,
  notifications: notificationsReducer,
  checkout: checkoutReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
