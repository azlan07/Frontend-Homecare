import React, { useState, useEffect } from 'react';
import { Navbar, Sidebar } from '../Components/';

const Payment = () => {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/payment');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setPayments(data.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        {/* Konten utama aplikasi */}
        <div className="p-4 flex-1">
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4">No</th>
                  <th className="py-2 px-4">Id Payment</th>
                  <th className="py-2 px-4">Id Order</th>
                  {/* <th className="py-2 px-4">Id Patient</th>
                  <th className="py-2 px-4">Total Harga</th> */}
                </tr>
              </thead>
              <tbody>
                {payments.map((payment, index) => (
                  <tr key={payment.id}>
                    <td className="py-2 px-4">{index + 1}</td>
                    <td className="py-2 px-4">{payment.id}</td>
                    <td className="py-2 px-4">{payment.order_id}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-100">
                  <th className="py-2 px-4">No</th>
                  <th className="py-2 px-4">Id Payment</th>
                  <th className="py-2 px-4">Id Order</th>
                  {/* <th className="py-2 px-4">Id Patient</th>
                  <th className="py-2 px-4">Total Harga</th> */}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
