import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cartService from '@api/services/cartService';

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  status: 'idle',
  error: null,
};

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    return await cartService.get();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const addToCart = createAsyncThunk('cart/addItem', async (payload, { rejectWithValue }) => {
  try {
    return await cartService.addItem(payload);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const updateCartItem = createAsyncThunk('cart/updateItem', async ({ id, quantity }, { rejectWithValue }) => {
  try {
    return await cartService.updateItem(id, { quantity });
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const removeCartItem = createAsyncThunk('cart/removeItem', async (id, { rejectWithValue }) => {
  try {
    await cartService.removeItem(id);
    return id;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const clearCart = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
  try {
    await cartService.clear();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

function applyCartPayload(state, data) {
  state.items = data.items || [];
  state.totalItems = data.total_items ?? state.items.reduce((sum, i) => sum + i.quantity, 0);
  state.totalPrice = data.total_price ?? state.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCart.fulfilled, (state, action) => { state.status = 'succeeded'; applyCartPayload(state, action.payload); })
      .addCase(fetchCart.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(addToCart.fulfilled, (state, action) => applyCartPayload(state, action.payload))
      .addCase(updateCartItem.fulfilled, (state, action) => applyCartPayload(state, action.payload))
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
        state.totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
        state.totalPrice = state.items.reduce((sum, i) => sum + i.quantity * i.price, 0);
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
        state.totalItems = 0;
        state.totalPrice = 0;
      });
  },
});

export default cartSlice.reducer;
