import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import wishlistService from '@api/services/wishlistService';

const initialState = { items: [], status: 'idle', error: null };

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try { return await wishlistService.list(); } catch (err) { return rejectWithValue(err.message); }
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (productId, { rejectWithValue }) => {
  try { return await wishlistService.add(productId); } catch (err) { return rejectWithValue(err.message); }
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (id, { rejectWithValue }) => {
  try { await wishlistService.remove(id); return id; } catch (err) { return rejectWithValue(err.message); }
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchWishlist.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload.results || action.payload; })
      .addCase(fetchWishlist.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(addToWishlist.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.id !== action.payload);
      });
  },
});

export default wishlistSlice.reducer;
