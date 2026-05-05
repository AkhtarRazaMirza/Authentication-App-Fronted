import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import { Login, Register, Profile } from './components/index.js';

function App() {
  useEffect(() => {
  const params = new URLSearchParams(window.location.search);

  const accessToken = params.get("accessToken");
  const refreshToken = params.get("refreshToken");

  if (accessToken) {
    localStorage.setItem("accessToken", accessToken);
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
    }

    console.log("Login successful");

    // optional: clean URL
    window.history.replaceState({}, document.title, "/");
  }
}, []);

  return (
    <>
    <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
    </div>
    </>
  )
}

export default App
