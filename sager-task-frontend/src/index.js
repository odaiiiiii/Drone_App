import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { DroneProvider } from "./context/DroneContext";
import 'leaflet/dist/leaflet.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <DroneProvider>
      <App />
    </DroneProvider>
  </React.StrictMode>
);
