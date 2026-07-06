import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import paymentService from '@api/services/paymentService';

const initialState = { intent: null, status: 'idle', error: null };

export const createPaymentIntent = createAsyncThunk('payments/createIntent', async (payload, { rejectWithValue }) => {
  try { return await paymentService.createIntent(payload); } catch (err) { return rejectWithValue(err.message); }
});

export const verifyPayment = createAsyncThunk('payments/verify', async (payload, { rejectWithValue }) => {
  try { return await paymentService.verify(payload); } catch (err) { return rejectWithValue(err.message); }
});

const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createPaymentIntent.pending, (state) => { state.status = 'loading'; })
      .addCase(createPaymentIntent.fulfilled, (state, action) => { state.status = 'succeeded'; state.intent = action.payload; })
      .addCase(createPaymentIntent.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; });
  },
});

export default paymentsSlice.reducer;
