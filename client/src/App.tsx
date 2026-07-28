import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PageView from './pages/PageView';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminPages from './pages/AdminPages';
import AdminPageEditor from './pages/AdminPageEditor';
import AdminSettings from './pages/AdminSettings';
import NotFoundPage from './pages/NotFoundPage';
import { useAuth } from './context/AuthContext';

function PrivateAdmin({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="home" element={<HomePage />} />
        <Route path="about" element={<PageView slug="about" />} />
        <Route path="services" element={<PageView slug="services" />} />
        <Route path="universities" element={<PageView slug="universities" />} />
        <Route path="team" element={<PageView slug="team" />} />
        <Route path="contact" element={<PageView slug="contact" />} />
        <Route path="america" element={<PageView slug="america" />} />
        <Route path="uk" element={<PageView slug="uk" />} />
        <Route path="canada" element={<PageView slug="canada" />} />
        <Route path="australia" element={<PageView slug="australia" />} />
        <Route path="japan" element={<PageView slug="japan" />} />
        <Route path="south-korea" element={<PageView slug="south-korea" />} />
      </Route>
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <PrivateAdmin>
            <AdminDashboard />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/pages"
        element={
          <PrivateAdmin>
            <AdminPages />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/edit/:id"
        element={
          <PrivateAdmin>
            <AdminPageEditor />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <PrivateAdmin>
            <AdminSettings />
          </PrivateAdmin>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
