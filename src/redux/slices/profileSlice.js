import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import profileService from '@api/services/profileService';

const initialState = { data: null, status: 'idle', error: null };

export const fetchProfile = createAsyncThunk('profile/fetch', async (_, { rejectWithValue }) => {
  try { return await profileService.get(); } catch (err) { return rejectWithValue(err.message); }
});

export const updateProfile = createAsyncThunk('profile/update', async (payload, { rejectWithValue }) => {
  try { return await profileService.update(payload); } catch (err) { return rejectWithValue(err.message); }
});

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.fulfilled, (state, action) => { state.data = action.payload; })
      .addCase(updateProfile.fulfilled, (state, action) => { state.data = action.payload; });
  },
});

export default profileSlice.reducer;
