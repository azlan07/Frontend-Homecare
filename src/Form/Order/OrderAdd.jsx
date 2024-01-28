import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createOrders } from '../../features/orderSlice';
import { useNavigate } from 'react-router-dom';

const OrderAdd = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [newOrder, setNewOrder] = useState({
    patient_id: '',
    amount: '',
    description: '',
    started_at: '',
    ended_at: '',
  });

  const loading = useSelector(state => state.orders.status === 'loading');
  const error = useSelector(state => state.orders.error);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrder((prevOrder) => ({
      ...prevOrder,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const addOrder = async () => {
    try {
      await dispatch(createOrders(newOrder));
      setNewOrder({
        patient_id: '',
        amount: '',
        description: '',
        started_at: '',
        ended_at: '',
      });
      navigate('/order');
    } catch (error) {
      console.error('Error menambahkan order:', error);
    }
  };

  return (
    <div className="my-4 p-4 bg-white rounded-md">
      <h2 className="text-2xl font-semibold mb-4">Form New Order</h2>
      <form className="flex flex-wrap">
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="patient_id">
            Patient ID:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="patient_id"
            value={newOrder.patient_id}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="amount">
            Amount:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="amount"
            value={newOrder.amount}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
            Description:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="description"
            value={newOrder.description}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="started_at">
            Started At:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="started_at"
            value={newOrder.started_at}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="ended_at">
            Ended At:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="ended_at"
            value={newOrder.ended_at}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <button
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold mt-4 py-2 px-4 rounded focus:outline-none focus:shadow-outline ${loading && 'opacity-50 cursor-not-allowed'}`}
            type="button"
            onClick={addOrder}
            disabled={loading}
          >
            {loading ? 'Menambahkan...' : 'Tambah Order'}
          </button>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <button
            className='bg-yellow-500 hover:bg-yellow-700 text-white font-bold mt-4 py-2 px-4 rounded focus:outline-none focus:shadow-outline'
            type="button"
            onClick={handleCancel}
          >
            Batal
          </button>
        </div>
      </form>
      {error && (
        <div className="text-red-500 mt-2">{error}</div>
      )}
    </div>
  );
};

export default OrderAdd;
