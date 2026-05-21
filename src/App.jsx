import React, { useState, useEffect } from 'react';
import './App.css'; // Opsional, untuk styling nanti

function App() {
  // 1. State untuk menyimpan data cuaca, input kota, dan status loading/error
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState('Jakarta'); // Kota default
  const [inputCity, setInputCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Masukkan API Key kamu di sini
  const API_KEY = '18c4310da42a43cd8a812446262105'; 

  // 2. Fungsi untuk mengambil data dari API
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=no`
      );
      
      if (!response.ok) {
        throw new Error('Kota tidak ditemukan atau API Error');
      }
      
      const data = await response.json();
      setWeather(data); // Simpan data ke state
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // 3. useEffect untuk menjalankan fungsi fetch saat aplikasi pertama kali dibuka
  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  // 4. Handle ketika tombol Cari ditekan
  const handleSearch = (e) => {
    e.preventDefault();
    if (inputCity.trim() !== '') {
      setCity(inputCity);
    }
  };

  return (
    <div className="app-container">
      <h1>Aplikasi Cuaca Simpel</h1>
      
      {/* Form Pencarian */}
      <form onSubmit={handleSearch}>
        <input 
          type="text" 
          placeholder="Masukkan nama kota..." 
          value={inputCity}
          onChange={(e) => setInputCity(e.target.value)}
        />
        <button type="submit">Cari</button>
      </form>

      {/* Tampilan Loading dan Error */}
      {loading && <p>Sedang memuat data...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* 5. Tampilan Data Cuaca (Hanya muncul jika data ada) */}
      {weather && !loading && (
        <div className="weather-card">
          <h2>{weather.location.name}, {weather.location.country}</h2>
          <div className="weather-info">
            <img src={weather.current.condition.icon} alt="weather-icon" />
            <h3>{weather.current.temp_c}°C</h3>
          </div>
          <p>Kondisi: {weather.current.condition.text}</p>
          <p>Kelembaban: {weather.current.humidity}%</p>
          <p>Kecepatan Angin: {weather.current.wind_kph} km/jam</p>
        </div>
      )}
    </div>
  );
}

export default App;