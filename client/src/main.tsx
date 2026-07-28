import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { StudyAbroadProvider } from './context/StudyAbroadContext';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StudyAbroadProvider>
          <SettingsProvider>
            <App />
            <ToastContainer
              position="top-right"
              autoClose={3500}
              newestOnTop
              closeOnClick
              pauseOnHover
              theme="light"
              limit={3}
            />
          </SettingsProvider>
        </StudyAbroadProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
