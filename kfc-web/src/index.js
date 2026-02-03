import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css'; // We will use App.css for all styles

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);