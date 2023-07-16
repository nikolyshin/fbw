import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchUsersList } from '../../api';

export const getUsersList = createAsyncThunk('getUsersList', async (params) => {
  const response = await fetchUsersList(params);
  return response.data;
});

export const updatePlaneIncomes = createAction('updatePlaneIncomes');
export const updateOrdering = createAction('updateOrdering');
export const setSelectedFilters = createAction('setSelectedFilters');
export const clearSelectedFilters = createAction('clearSelectedFilters');

const initialState = {
  loading: false,
  planeIncomes: JSON.parse(localStorage.getItem('planIncomes')) || 14,
  selectedFilters: JSON.parse(localStorage.getItem('statsFilters')) || [],
  ordering: {
    field: 'orders',
    order: 'descend'
  },
  error: null
};

const planeReducer = createSlice({
  name: 'planeReducer',
  initialState,
  extraReducers: (builder) => {
    builder
      // .addCase(getUsersList.pending, (state) => {
      //   state.loading = true;
      // })
      // .addCase(getUsersList.fulfilled, (state, { payload }) => {
      //   state.usersList = payload;
      //   state.loading = false;
      //   state.error = null;
      // })
      // .addCase(getUsersList.rejected, (state, { payload }) => {
      //   state.loading = false;
      //   state.error = payload.error;
      // })

      .addCase(updatePlaneIncomes, (state, { payload }) => {
        state.planeIncomes = payload;
      })
      .addCase(updateOrdering, (state, { payload }) => {
        state.ordering = payload;
      })
      .addCase(setSelectedFilters, (state, { payload }) => {
        state.selectedFilters = payload;
      })
      .addCase(clearSelectedFilters, (state) => {
        state.selectedFilters = [];
      })
      // .addCase(deleteFromUsersList, (state, { payload }) => {
      //   state.usersList = state.usersList.filter(
      //     (item) => item.id !== payload.id
      //   );
      // })

      .addDefaultCase(() => {});
  }
});

export default planeReducer.reducer;
