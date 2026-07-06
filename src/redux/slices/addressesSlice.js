import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import addressService from '@api/services/addressService';

const initialState = { list: [], status: 'idle', error: null };

export const fetchAddresses = createAsyncThunk('addresses/fetch', async (_, { rejectWithValue }) => {
  try { return await addressService.list(); } catch (err) { return rejectWithValue(err.message); }
});

export const createAddress = createAsyncThunk('addresses/create', async (payload, { rejectWithValue }) => {
  try { return await addressService.create(payload); } catch (err) { return rejectWithValue(err.message); }
});

export const updateAddress = createAsyncThunk('addresses/update', async ({ id, payload }, { rejectWithValue }) => {
  try { return await addressService.update(id, payload); } catch (err) { return rejectWithValue(err.message); }
});

export const deleteAddress = createAsyncThunk('addresses/delete', async (id, { rejectWithValue }) => {
  try { await addressService.remove(id); return id; } catch (err) { return rejectWithValue(err.message); }
});

const addressesSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddresses.fulfilled, (state, action) => { state.list = action.payload.results || action.payload; })
      .addCase(createAddress.fulfilled, (state, action) => { state.list.push(action.payload); })
      .addCase(updateAddress.fulfilled, (state, action) => {
        const idx = state.list.findIndex((a) => a.id === action.payload.id);
        if (idx !== -1) state.list[idx] = action.payload;
      })
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.list = state.list.filter((a) => a.id !== action.payload);
      });
  },
});

export default addressesSlice.reducer;
