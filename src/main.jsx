import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './i18n/index.js';
import './index.css';
import { useStore } from './store/index.js';

// Apply persisted theme & direction
const { darkMode } = useStore.getState();
document.documentElement.classList.toggle('dark', darkMode);
document.documentElement.dir = 'ltr';
document.documentElement.lang = 'en';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
