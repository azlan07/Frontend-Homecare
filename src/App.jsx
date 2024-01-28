import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Assignment, Home, Order, Patient, Payment } from './Pages';
import { Provider } from 'react-redux';
import store from './app/store';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/patient" element={<Patient />} />
          {/* <Route path="/patient-add" element={<PatientAdd />} />
          <Route path="/patient-update/:patientId" element={<PatientUpdate />} /> */}
          <Route path="/order" element={<Order />} />
          {/* <Route path="/order-add" element={<OrderAdd />} /> */}
          <Route path="/payment" element={<Payment />} />
          <Route path="/assignment" element={<Assignment />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
