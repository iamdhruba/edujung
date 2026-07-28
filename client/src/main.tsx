import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { SettingsProvider } from './context/SettingsContext';
import { StudyAbroadProvider } from './context/StudyAbroadContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StudyAbroadProvider>
          <SettingsProvider>
            <App />
          </SettingsProvider>
        </StudyAbroadProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
