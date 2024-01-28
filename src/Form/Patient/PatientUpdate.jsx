import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { updatePatient } from '../../features/patientSlice';
import { useNavigate } from 'react-router-dom';

const PatientUpdate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { patientId } = useParams();
  const patients = useSelector(state => state.patients.patients);

  const [updatedPatient, setUpdatedPatient] = useState({
    name: '',
    sex: '',
    // Tambah properti lain sesuai kebutuhan
  });

  useEffect(() => {
    // Ambil data pasien berdasarkan patientId
    const currentPatient = patients.find(patient => patient.id === patientId);

    // Set nilai awal form berdasarkan data pasien
    if (currentPatient) {
      setUpdatedPatient({
        name: currentPatient.name,
        sex: currentPatient.sex,
        // Set properti lain sesuai kebutuhan
      });
    }
  }, [patients, patientId]);

  const handleUpdate = () => {
    // Dispatch aksi updatePatient dengan data yang baru
    dispatch(updatePatient({ patientId, updatedPatient }));

    // Setelah update, reset form
    setUpdatedPatient({
      name: '',
      sex: '',
      // Reset properti lain sesuai kebutuhan
    });

    // Navigasi kembali setelah update
    navigate('/patient');
  };

  return (
    <div className="my-4 p-4 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-semibold mb-4">Edit Patient</h2>
      <form>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Name:
          </label>
          <input
            className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            id="name"
            value={updatedPatient.name}
            onChange={(e) => setUpdatedPatient({ ...updatedPatient, name: e.target.value })}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sex">
            Sex:
          </label>
          <input
            className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            id="sex"
            value={updatedPatient.sex}
            onChange={(e) => setUpdatedPatient({ ...updatedPatient, sex: e.target.value })}
          />
        </div>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="button"
          onClick={handleUpdate}
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default PatientUpdate;
