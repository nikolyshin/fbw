import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUsers } from '../../api';

export const getUser = createAsyncThunk('getUser', async (params) => {
  const response = await fetchUsers(params);
  return response.data;
});

export const updateUser = createAction('updateUser');

const initialState = {
  loading: false,
  user: null,
  error: null
};

const userReducer = createSlice({
  name: 'user',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUser.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(getUser.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })
      .addCase(updateUser, (state, { payload }) => {
        state.user = { ...state.user, ...payload };
      })
      .addDefaultCase(() => {});
  }
});

export default userReducer.reducer;
