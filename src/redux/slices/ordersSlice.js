import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import orderService from '@api/services/orderService';

const initialState = { list: [], current: null, tracking: null, status: 'idle', error: null };

export const fetchOrders = createAsyncThunk('orders/fetchList', async (params, { rejectWithValue }) => {
  try { return await orderService.list(params); } catch (err) { return rejectWithValue(err.message); }
});

export const fetchOrderDetail = createAsyncThunk('orders/fetchDetail', async (id, { rejectWithValue }) => {
  try { return await orderService.detail(id); } catch (err) { return rejectWithValue(err.message); }
});

export const fetchOrderTracking = createAsyncThunk('orders/fetchTracking', async (id, { rejectWithValue }) => {
  try { return await orderService.track(id); } catch (err) { return rejectWithValue(err.message); }
});

export const cancelOrder = createAsyncThunk('orders/cancel', async (id, { rejectWithValue }) => {
  try { return await orderService.cancel(id); } catch (err) { return rejectWithValue(err.message); }
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchOrders.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload.results || action.payload; })
      .addCase(fetchOrders.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(fetchOrderDetail.fulfilled, (state, action) => { state.current = action.payload; })
      .addCase(fetchOrderTracking.fulfilled, (state, action) => { state.tracking = action.payload; });
  },
});

export default ordersSlice.reducer;
