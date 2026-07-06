import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import categoryService from '@api/services/categoryService';

const initialState = { list: [], status: 'idle', error: null };

export const fetchCategories = createAsyncThunk('categories/fetch', async (_, { rejectWithValue }) => {
  try { return await categoryService.list(); } catch (err) { return rejectWithValue(err.message); }
});

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload.results || action.payload; })
      .addCase(fetchCategories.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; });
  },
});

export default categoriesSlice.reducer;
