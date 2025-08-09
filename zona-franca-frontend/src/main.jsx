import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LotsPage from './pages/LotsPage';
import SharePage from './pages/SharePage';
import 'leaflet/dist/leaflet.css';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LotsPage />} />
        <Route path="/share/:token" element={<SharePage />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
