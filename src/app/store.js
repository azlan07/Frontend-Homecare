import { configureStore } from '@reduxjs/toolkit';
import patientsReducer from '../features/patientSlice';
import ordersReducer from '../features/orderSlice';

const store = configureStore({
  reducer: {
    patients: patientsReducer,
    orders: ordersReducer,
  },
});

export default store;
