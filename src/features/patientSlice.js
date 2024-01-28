import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const getPatients = createAsyncThunk('patients/getPatients', async () => {
  try {
    const response = await axios.get('http://localhost:3000/patient');
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const createPatients = createAsyncThunk('patients/createPatients', async (newPatient) => {
  try {
    const response = await axios.post('http://localhost:3000/patient', newPatient);
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const updatePatient = createAsyncThunk('patients/updatePatient', async ({ patientId, updatedPatient }) => {
    // console.log("patien",patientId);
    // console.log("updated",updatedPatient);
  try {
    const response = await axios.put(`http://localhost:3000/patient/${patientId}`, updatedPatient);
    return response.data.data;
  } catch (error) {
    throw error;
  }
});

export const deletePatient = createAsyncThunk('patients/deletePatient', async (patientId) => {
  try {
    await axios.delete(`http://localhost:3000/patient/${patientId}`);
    return patientId;
  } catch (error) {
    throw error;
  }
});

const initialState = {
  patients: [],
  status: 'idle',
  error: null,
};

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {},  // Hapus bagian ini jika tidak ingin menggunakan fungsi reducers
  extraReducers: builder => {
    builder
      .addCase(getPatients.pending, state => {
        state.status = 'loading';
      })
      .addCase(getPatients.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.patients = action.payload;
      })
      .addCase(getPatients.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createPatients.pending, state => {
        state.status = 'loading';
      })
      .addCase(createPatients.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.patients.push(action.payload);
      })
      .addCase(createPatients.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(updatePatient.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.patients = state.patients.map(patient => 
          (patient.id === action.payload.id ? action.payload : patient)
        );
      })
      .addCase(deletePatient.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.patients = state.patients.filter(patient => patient.id !== action.payload);
      });
  },
});

export default patientsSlice.reducer;
