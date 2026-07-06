import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import notificationService from '@api/services/notificationService';

const initialState = { list: [], unreadCount: 0, status: 'idle', error: null };

export const fetchNotifications = createAsyncThunk('notifications/fetch', async (_, { rejectWithValue }) => {
  try { return await notificationService.list(); } catch (err) { return rejectWithValue(err.message); }
});

export const markNotificationRead = createAsyncThunk('notifications/markRead', async (id, { rejectWithValue }) => {
  try { await notificationService.markRead(id); return id; } catch (err) { return rejectWithValue(err.message); }
});

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.list = action.payload.results || action.payload;
        state.unreadCount = state.list.filter((n) => !n.is_read).length;
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        const n = state.list.find((n) => n.id === action.payload);
        if (n) n.is_read = true;
        state.unreadCount = state.list.filter((n) => !n.is_read).length;
      });
  },
});

export default notificationsSlice.reducer;
