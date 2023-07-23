import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  fetchGetCompaniesLimits,
  fetchGetCompaniesSurcharge,
  fetchPatchCompaniesSurcharge,
  fetchSetCompaniesLimits,
  fetchUsersList
} from '../../api';
import dayjs from 'dayjs';

export const getUsersList = createAsyncThunk('getUsersList', async (params) => {
  const response = await fetchUsersList(params);
  return response.data;
});

export const getCompanies = createAsyncThunk('getCompanies', async (params) => {
  const response = await fetchGetCompaniesLimits(params);
  return response.data;
});
export const setCompanies = createAsyncThunk('setCompanies', async (params) => {
  const response = await fetchSetCompaniesLimits(params);
  return response.data;
});

export const getSurcharge = createAsyncThunk('getSurcharge', async (params) => {
  const response = await fetchGetCompaniesSurcharge(params);
  return response.data;
});

export const setSurcharge = createAsyncThunk('setSurcharge', async (params) => {
  const response = await fetchPatchCompaniesSurcharge(params);
  return response.data;
});

export const updatePlaneIncomes = createAction('updatePlaneIncomes');
export const updateOrdering = createAction('updateOrdering');
export const setSelectedFilters = createAction('setSelectedFilters');
export const clearSelectedFilters = createAction('clearSelectedFilters');
export const setColumnsSelectOrders = createAction('setColumnsSelectOrders');
export const setColumnsSelectWh = createAction('setColumnsSelectWh');
export const setPlaneDate = createAction('setPlaneDate');
export const setSearch = createAction('setSearch');
export const setSelectedPresets = createAction('setSelectedPresets');

const initialState = {
  loading: false,
  search: '',
  columnsSelectOrders: [],
  columnsSelectWh: [],
  planeIncomes: JSON.parse(localStorage.getItem('planIncomes')) || 14,
  selectedFilters: JSON.parse(localStorage.getItem('statsFilters')) || [],
  companies: null,
  surcharge: null,
  date: [dayjs().subtract(30, 'days'), dayjs().subtract(1, 'days')],
  ordering: {
    field: 'orders',
    order: 'descend'
  },
  selectedPresets: null,
  error: null
};

const planeReducer = createSlice({
  name: 'planeReducer',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(setSelectedPresets, (state, { payload }) => {
        state.selectedPresets = payload;
      })
      .addCase(setSearch, (state, { payload }) => {
        state.search = payload;
      })
      .addCase(setPlaneDate, (state, { payload }) => {
        state.date = payload;
      })
      .addCase(setColumnsSelectOrders, (state, { payload }) => {
        state.columnsSelectOrders = payload;
      })
      .addCase(setColumnsSelectWh, (state, { payload }) => {
        state.columnsSelectWh = payload;
      })

      /////
      .addCase(getSurcharge.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSurcharge.fulfilled, (state, { payload }) => {
        state.surcharge = payload.value;
        state.loading = false;
        state.error = null;
      })
      .addCase(getSurcharge.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })

      /////
      .addCase(setSurcharge.pending, (state) => {
        state.loading = true;
      })
      .addCase(setSurcharge.fulfilled, (state, { payload }) => {
        state.surcharge = payload.value;
        state.loading = false;
        state.error = null;
      })
      .addCase(setSurcharge.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })

      //////
      .addCase(getCompanies.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCompanies.fulfilled, (state, { payload }) => {
        state.companies = payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(getCompanies.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })
      ////

      .addCase(setCompanies.pending, (state) => {
        state.loading = true;
      })
      .addCase(setCompanies.fulfilled, (state, { payload }) => {
        state.companies = { ...state.companies, ...payload };
        state.loading = false;
        state.error = null;
      })
      .addCase(setCompanies.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload.error;
      })

      /////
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
