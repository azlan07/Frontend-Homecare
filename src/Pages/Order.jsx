import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getOrders, deleteOrder } from '../features/orderSlice';
import { Navbar, Sidebar } from '../Components';

const Order = () => {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders.orders);
  const status = useSelector(state => state.orders.status);
  const error = useSelector(state => state.orders.error);
  const location = useLocation();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(parseInt(new URLSearchParams(location.search).get('page')) || 1);
  const pageSize = 5; // Jumlah data per halaman

  useEffect(() => {
    dispatch(getOrders());
  }, [dispatch]);

  const handleDeleteOrder = async (orderId) => {
    try {
      await dispatch(deleteOrder(orderId));
    } catch (error) {
      console.error('Error deleting order:', error);
    }
  };

  const totalOrders = orders.length;
  const totalPages = Math.ceil(totalOrders / pageSize);
  // const paginatedOrders = orders.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const paginatedOrders = orders
  .slice()
  .sort((a, b) => b.id - a.id)
  .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    navigate(`/order?page=${page}`);
  };

  if (status === 'loading') {
    return (
      <div>
        <Navbar />
        <div className="flex">
          <Sidebar />
          {/* Konten utama aplikasi */}
          <div className="p-4 flex-1">
            <div className="overflow-x-auto text-center">
              <span className="loading loading-infinity loading-lg"></span>
              <div>Loading...</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (status === 'failed') {
    return (
      <div>
        <Navbar />
        <div className="flex">
          <Sidebar />
          {/* Konten utama aplikasi */}
          <div className="p-4 flex-1">
            <div className="overflow-x-auto">
              <div className='bg-error'>Error: {error}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const formatAmount = (amount) => {
    const parsedAmount = parseFloat(amount);
  
    if (!isNaN(parsedAmount)) {
      // Format angka dengan menambahkan ,00 pada akhirnya
      const formattedAmount = parsedAmount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      return `Rp. ${formattedAmount}`;
    } else {
      return 'Rp. 0,00';
    }
  };  

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp * 1000); // Ubah ke milidetik karena JavaScript menggunakan detik
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    };
  
    return new Intl.DateTimeFormat('en-US', options).format(date);
  };
  

  const renderPageNumbers = () => {
    const pageNumbers = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 4; i++) {
        pageNumbers.push(i);
      }
      pageNumbers.push('...');
      pageNumbers.push(totalPages);
    } else if (currentPage >= totalPages - 2) {
      pageNumbers.push(1);
      pageNumbers.push('...');
      for (let i = totalPages - 3; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      pageNumbers.push(1);
      pageNumbers.push('...');
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pageNumbers.push(i);
      }
      pageNumbers.push('...');
      pageNumbers.push(totalPages);
    }

    return pageNumbers.map((number, index) => (
      <button
        key={index}
        className={`join-item btn ${number === '...' ? 'btn-disabled' : ''} ${currentPage === number ? 'btn-primary' : ''}`}
        onClick={() => (number !== '...' ? handlePageChange(number) : null)}
      >
        {number}
      </button>
    ));
  };

  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar />
        {/* Konten utama aplikasi */}
        <div className="p-4 flex-1">
          <div className="overflow-x-auto">
            <div>
              <Link to={'/order-add'} className='btn bg-sky-600 hover:bg-sky-400 text-white'>Add Order</Link>
              <div className="overflow-x-auto">
                <table className="table border-2 table-zebra mt-2 mb-2">
                  <thead>
                    <tr className='text-center'>
                      <th>No</th>
                      <th>Order Id</th>
                      <th>Patient Id</th>
                      <th>Amount</th>
                      <th>Description</th>
                      <th>Started At</th>
                      <th>Ended At</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedOrders.map((order, index) => (
                      <tr key={order.id} className='text-center'>
                        <td>{index + 1}</td>
                        <td>Order {order.id}</td>
                        <td>{order.patient_id}</td>
                        <td>{formatAmount(order.amount)}</td>
                        <td>{order.description}</td>
                        <td>{formatTimestamp(order.started_at)}</td>
                        <td>{formatTimestamp(order.ended_at)}</td>
                        <td className="flex flex-col">
                          <button className="button bg-slate-600 p-2 hover:bg-slate-400 text-white">Details</button>
                          <Link to={`/order-update/${order.id}`} className="button bg-sky-600 p-2 hover:bg-sky-400 text-white text-center">Update</Link>
                          <button
                            className="button bg-red-600 p-2 hover:bg-red-400 text-white"
                            onClick={() => handleDeleteOrder(order.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="join">
                {renderPageNumbers()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;

