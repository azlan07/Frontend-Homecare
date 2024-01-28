import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPatients } from '../../features/patientSlice';
import { useNavigate } from 'react-router-dom';

const PatientAdd = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [newPatient, setNewPatient] = useState({
    name: '',
    sex: 1,
    date_of_birth: '',
    latitude: '', // Tambahkan latitude
    longitude: '', // Tambahkan longitude
  });

  const [markerPosition, setMarkerPosition] = useState({
    lat: '',
    lng: '',
  });

  const loading = useSelector(state => state.patients.status === 'loading');
  const error = useSelector(state => state.patients.error);

  // Map
  let map, infoWindow, currentMarker;
  const [markers, setMarkers] = useState([]);

  const initMap = () => {
    map = new window.google.maps.Map(document.getElementById("map"), {
      center: { lat: -0.9142896915674382, lng: 100.40206649228672 },
      zoom: 18,
    });

    map.addListener('click', handleMapClick);
  };

  const handleMapClick = (event) => {
    const clickedPosition = {
      lat: event.latLng.lat(),
      lng: event.latLng.lng(),
    };

    setMarkerPosition(clickedPosition);
    createMarker(clickedPosition);
  };

  const createMarker = (position) => {
    if (currentMarker) {
      currentMarker.setMap(null);
    }

    const marker = new window.google.maps.Marker({
      position: new window.google.maps.LatLng(position.lat, position.lng),
      map,
      title: "Lokasi yang Diklik",
      animation: window.google.maps.Animation.DROP,
    });

    const infoWindow = new window.google.maps.InfoWindow({
      content: `Lokasi yang Diklik 📍 <br/> Latitude: ${position.lat}, Longitude: ${position.lng}`,
    });

    marker.addListener("click", () => {
      map.setZoom(8);
      infoWindow.open(map, marker);
    });

    setMarkers([...markers, marker]);
    currentMarker = marker;
  };

  useEffect(() => {
    if (!window.google) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyABEVv6G4y8jlRsX160d_F62DaWx6TlGgk&callback=initMap&v=weekly`; // Ganti YOUR_API_KEY dengan kunci API Google Maps Anda
      script.defer = true;
      document.head.appendChild(script);
      script.addEventListener("load", initMap);
    } else {
      initMap();
    }
  }, []);
  // End Map

  const addPatient = async () => {
    try {
      // Menggabungkan nilai latitude dan longitude ke dalam data pasien sebelum dispatch
      const patientWithLocation = {
        ...newPatient,
        latitude: markerPosition.lat,
        longitude: markerPosition.lng,
      };

      await dispatch(createPatients(patientWithLocation));
      setNewPatient({
        name: '',
        sex: 1,
        date_of_birth: '',
        latitude: '', // Reset latitude
        longitude: '', // Reset longitude
      });
      setMarkerPosition({
        lat: '',
        lng: '',
      });
      navigate('/patient');
    } catch (error) {
      console.error('Error menambahkan pasien:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPatient((prevPatient) => ({
      ...prevPatient,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="my-4 p-4 bg-white rounded-md">
      <h2 className="text-2xl font-semibold mb-4">Form New Patient</h2>
      <form className="flex flex-wrap">
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Nama:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="name"
            value={newPatient.name}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sex">
            Jenis Kelamin:
          </label>
          <select
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            name="sex"
            value={newPatient.sex}
            onChange={handleInputChange}
          >
            <option value={1}>LAKI-LAKI</option>
            <option value={2}>PEREMPUAN</option>
          </select>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="date_of_birth">
            Tanggal Lahir:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="date"
            name="date_of_birth"
            value={newPatient.date_of_birth}
            onChange={handleInputChange}
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="latitude">
            Latitude:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="latitude"
            value={markerPosition.lat}
            readOnly
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="longitude">
            Longitude:
          </label>
          <input
            className="w-full px-3 py-2 border rounded focus:outline-none focus:shadow-outline"
            type="text"
            name="longitude"
            value={markerPosition.lng}
            readOnly
          />
        </div>
        <div className="w-full md:w-1/2 lg:w-1/4 p-2">
          <button
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold mt-4 py-2 px-4 rounded focus:outline-none focus:shadow-outline ${loading && 'opacity-50 cursor-not-allowed'}`}
            type="button"
            onClick={addPatient}
            disabled={loading}
          >
            {loading ? 'Menambahkan...' : 'Tambah Pasien'}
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
      <div className="w-full mt-4">
        <h1 className='text-center text-sm font-bold mb-2'>Silahkan tentukan Latitude dan Longitude pada Map</h1>
        <div id="map" className="w-full h-96"></div>
      </div>
    </div>
  );
};

export default PatientAdd;
