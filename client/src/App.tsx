import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import PageView from './pages/PageView';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminPages from './pages/AdminPages';
import AdminPageEditor from './pages/AdminPageEditor';
import AdminStudyAbroad from './pages/AdminStudyAbroad';
import AdminCountryUniversities from './pages/AdminCountryUniversities';
import AdminSettings from './pages/AdminSettings';
import AdminUsers from './pages/AdminUsers';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import StudyAbroadPage from './pages/StudyAbroadPage';
import NotFoundPage from './pages/NotFoundPage';
import { useAuth } from './context/AuthContext';

function PrivateAdmin({ children }: { children: JSX.Element }) {
  const { isAuthenticated, isAdmin, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-sm font-semibold text-gray-500">
        Checking your session...
      </div>
    );
  }
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return isAdmin ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="home" element={<HomePage />} />
        <Route path="about" element={<PageView slug="about" />} />
        <Route path="services" element={<PageView slug="services" />} />
        <Route path="study-abroad" element={<StudyAbroadPage />} />
        <Route path="universities" element={<PageView slug="universities" />} />
        <Route path="team" element={<PageView slug="team" />} />
        <Route path="contact" element={<PageView slug="contact" />} />
        <Route path="america" element={<PageView slug="america" />} />
        <Route path="uk" element={<PageView slug="uk" />} />
        <Route path="canada" element={<PageView slug="canada" />} />
        <Route path="australia" element={<PageView slug="australia" />} />
        <Route path="japan" element={<PageView slug="japan" />} />
        <Route path="south-korea" element={<PageView slug="south-korea" />} />
        <Route path=":slug" element={<PageView />} />
      </Route>
      <Route path="/login" element={<AdminLoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/admin/login" element={<Navigate to="/login" replace />} />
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
        path="/admin/study-abroad"
        element={
          <PrivateAdmin>
            <AdminStudyAbroad />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/study-abroad/edit/:id"
        element={
          <PrivateAdmin>
            <AdminPageEditor />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/study-abroad/:slug/universities"
        element={
          <PrivateAdmin>
            <AdminCountryUniversities />
          </PrivateAdmin>
        }
      />
      <Route
        path="/admin/users"
        element={
          <PrivateAdmin>
            <AdminUsers />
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
