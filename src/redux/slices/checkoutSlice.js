import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import checkoutService from '@api/services/checkoutService';
import paymentService from '@api/services/paymentService';

const initialState = {
  selectedAddressId: null,
  paymentMethod: 'card',
  placedOrder: null,
  status: 'idle', // idle | placing | paying | succeeded | failed
  error: null,
};

/**
 * Places the order, then — for anything other than COD — immediately
 * creates + verifies a payment intent. In mock mode (no Razorpay keys on
 * the backend) verification always succeeds, so this still exercises the
 * full checkout -> payment -> success flow end-to-end without a real
 * gateway configured.
 */
export const placeOrder = createAsyncThunk(
  'checkout/placeOrder',
  async ({ address, paymentMethod, notes }, { rejectWithValue }) => {
    try {
      const order = await checkoutService.create({ address, payment_method: paymentMethod, notes });

      if (paymentMethod === 'cod') {
        return order;
      }

      const intent = await paymentService.createIntent({ order: order.id });
      await paymentService.verify({
        order: order.id,
        gateway_order_id: intent.gateway_order_id,
        gateway_payment_id: `mock_payment_${Date.now()}`,
        gateway_signature: '',
      });

      return order;
    } catch (err) {
      return rejectWithValue(err.message || 'Could not complete your order. Please try again.');
    }
  }
);

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setSelectedAddress(state, action) {
      state.selectedAddressId = action.payload;
    },
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload;
    },
    resetCheckout(state) {
      state.placedOrder = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.status = 'placing';
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.placedOrder = action.payload;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { setSelectedAddress, setPaymentMethod, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
