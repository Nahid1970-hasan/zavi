import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id)
      if (existing) existing.quantity += 1
      else state.items.push({ ...action.payload, quantity: 1 })
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find((i) => i.id === id)
      if (!item) return
      if (quantity < 1) state.items = state.items.filter((i) => i.id !== id)
      else item.quantity = quantity
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + (i.quantity || 1), 0)
export const selectCartItems = (state) => state.cart.items
export default cartSlice.reducer
