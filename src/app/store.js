import { configureStore } from '@reduxjs/toolkit';
import planeReducer from './slices/planeReducer';
import userReducer from './slices/userReducer';
import usersListReducer from './slices/usersListReducer';

export const store = configureStore({
  reducer: {
    user: userReducer,
    usersList: usersListReducer,
    plane: planeReducer
  },
  devTools: process.env.NODE_ENV !== 'production',
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true,
      serializableCheck: false
    })
});
