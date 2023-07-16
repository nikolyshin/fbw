import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUsersList } from '../../api';

export const getUsersList = createAsyncThunk('getUsersList', async (params) => {
  const response = await fetchUsersList(params);
  return response.data;
});

export const updateUsersList = createAction('updateUsersList');
export const deleteFromUsersList = createAction('deleteFromUsersList');
export const addToUsersList = createAction('addToUsersList');

const initialState = {
  loading: false,
  usersList: null,
  error: null
};

const usersListReducer = createSlice({
  name: 'usersList',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getUsersList.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUsersList.fulfilled, (state, { payload }) => {
        state.usersList = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(getUsersList.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })

      .addCase(addToUsersList, (state, { payload }) => {
        state.usersList = [...state.usersList, payload];
      })
      .addCase(deleteFromUsersList, (state, { payload }) => {
        state.usersList = state.usersList.filter(
          (item) => item.id !== payload.id
        );
      })

      .addDefaultCase(() => {});
  }
});

export default usersListReducer.reducer;
