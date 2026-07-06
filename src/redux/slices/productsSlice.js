import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import productService from '@api/services/productService';

const initialState = {
  list: [],
  featured: [],
  trending: [],
  searchResults: [],
  current: null,
  count: 0,
  status: 'idle',
  error: null,
};

export const fetchProducts = createAsyncThunk('products/fetchList', async (params, { rejectWithValue }) => {
  try { return await productService.list(params); } catch (err) { return rejectWithValue(err.message); }
});

export const fetchProductDetail = createAsyncThunk('products/fetchDetail', async (id, { rejectWithValue }) => {
  try { return await productService.detail(id); } catch (err) { return rejectWithValue(err.message); }
});

export const fetchFeaturedProducts = createAsyncThunk('products/fetchFeatured', async (_, { rejectWithValue }) => {
  try { return await productService.featured(); } catch (err) { return rejectWithValue(err.message); }
});

export const fetchTrendingProducts = createAsyncThunk('products/fetchTrending', async (_, { rejectWithValue }) => {
  try { return await productService.trending(); } catch (err) { return rejectWithValue(err.message); }
});

export const searchProducts = createAsyncThunk('products/search', async (query, { rejectWithValue }) => {
  try { return await productService.search(query); } catch (err) { return rejectWithValue(err.message); }
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearCurrentProduct(state) { state.current = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload.results || action.payload;
        state.count = action.payload.count ?? state.list.length;
      })
      .addCase(fetchProducts.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(fetchProductDetail.pending, (state) => { state.status = 'loading'; state.current = null; })
      .addCase(fetchProductDetail.fulfilled, (state, action) => { state.status = 'succeeded'; state.current = action.payload; })
      .addCase(fetchProductDetail.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(fetchFeaturedProducts.fulfilled, (state, action) => { state.featured = action.payload.results || action.payload; })
      .addCase(fetchTrendingProducts.fulfilled, (state, action) => { state.trending = action.payload.results || action.payload; })
      .addCase(searchProducts.fulfilled, (state, action) => { state.searchResults = action.payload.results || action.payload; });
  },
});

export const { clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
