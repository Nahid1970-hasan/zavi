import { configureStore } from '@reduxjs/toolkit'
import appReducer from './slices/appSlice'
import cartReducer from './slices/cartSlice'
import { placeholderApi } from './api/placeholderApi'
import { productsApi } from './api/productsApi'

export const store = configureStore({
  reducer: {
    app: appReducer,
    cart: cartReducer,
    [placeholderApi.reducerPath]: placeholderApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      placeholderApi.middleware,
      productsApi.middleware
    ),
})
