import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getOrders = createAsyncThunk('orders/getOrders', async () => {
  try {
    const response = await axios.get('http://localhost:3000/order');
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const createOrders = createAsyncThunk('orders/createOrders', async (newOrder) => {
  try {
    const response = await axios.post('http://localhost:3000/order', newOrder);
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const updateOrder = createAsyncThunk('orders/updateOrder', async ({ orderId, updatedOrder }) => {
    // console.log("patien",orderId);
    // console.log("updated",updatedOrder);
  try {
    const response = await axios.put(`http://localhost:3000/order/${orderId}`, updatedOrder);
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const deleteOrder = createAsyncThunk('orders/deleteOrder', async (orderId) => {
  try {
    await axios.delete(`http://localhost:3000/order/${orderId}`);
    return orderId;
  } catch (error) {
    throw error;
  }
});

const initialState = {
  orders: [],
  status: 'idle',
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {},  // Hapus bagian ini jika tidak ingin menggunakan fungsi reducers
  extraReducers: builder => {
    builder
      .addCase(getOrders.pending, state => {
        state.status = 'loading';
      })
      .addCase(getOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders = action.payload;
      })
      .addCase(getOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createOrders.pending, state => {
        state.status = 'loading';
      })
      .addCase(createOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders.push(action.payload);
      })
      .addCase(createOrders.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders = state.orders.map(order => 
          (order.id === action.payload.id ? action.payload : order)
        );
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.orders = state.orders.filter(order => order.id !== action.payload);
      });
  },
});

export default ordersSlice.reducer;
