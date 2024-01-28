import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getPatients, deletePatient } from '../features/patientSlice';
import { Navbar, Sidebar } from '../Components';

const Patient = () => {
  const dispatch = useDispatch();
  const patients = useSelector(state => state.patients.patients);
  const status = useSelector(state => state.patients.status);
  const error = useSelector(state => state.patients.error);
  const location = useLocation();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(parseInt(new URLSearchParams(location.search).get('page')) || 1);
  const pageSize = 5; // Jumlah data per halaman

  useEffect(() => {
    dispatch(getPatients());
  }, [dispatch]);

  const handleDeletePatient = async (patientId) => {
    try {
      await dispatch(deletePatient(patientId));
    } catch (error) {
      console.error('Error deleting patient:', error);
    }
  };

  const totalPatients = patients.length;
  const totalPages = Math.ceil(totalPatients / pageSize);
  // const paginatedPatients = patients.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const paginatedPatients = patients
  .slice()
  .sort((a, b) => b.id - a.id)
  .slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    navigate(`/patient?page=${page}`);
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
              <Link to={'/patient-add'} className='btn bg-sky-600 hover:bg-sky-400 text-white'>Add Patient</Link>
              <div className="overflow-x-auto">
                <table className="table border-2 table-zebra mt-2 mb-2">
                  <thead>
                    <tr className='text-center'>
                      <th>No</th>
                      <th>Patient Id</th>
                      <th>Name</th>
                      <th>Sex</th>
                      <th>Birth</th>
                      <th>Lat & Long</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedPatients.map((patient, index) => (
                      <tr key={patient.id} className='text-center'>
                        <td>{index + 1}</td>
                        <td>Patient {patient.id}</td>
                        <td>{patient.name}</td>
                        <td>{patient.sex === 1 ? 'LAKI-LAKI' : patient.sex === 2 ? 'PEREMPUAN' : 'Unknown'}</td>
                        <td>{patient.date_of_birth ? new Date(patient.date_of_birth).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'data kosong'}</td>
                        <td>{patient.latitude} & {patient.longitude}</td>
                        <td className="flex flex-col">
                          <button className="button bg-slate-600 p-2 hover:bg-slate-400 text-white">Details</button>
                          <Link to={`/patient-update/${patient.id}`} className="button bg-sky-600 p-2 hover:bg-sky-400 text-white text-center">Update</Link>
                          <button
                            className="button bg-red-600 p-2 hover:bg-red-400 text-white"
                            onClick={() => handleDeletePatient(patient.id)}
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

export default Patient;

