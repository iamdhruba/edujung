import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../api';
import { useAuth } from '../context/AuthContext';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/admin', { replace: true });
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const data = await loginAdmin(email.trim(), password);
      login(data.token);
      navigate('/admin');
    } catch {
      setError('Invalid email or password.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-10">
      <div className="w-full max-w-md border border-gray-200 bg-white p-7 shadow-lg sm:p-9">
        <div className="mb-8 text-center">
          <img src="/logo.png" alt="EduJung Co. Ltd." className="mx-auto h-20 w-auto" />
          <h1 className="mt-4 text-2xl font-bold text-green-900">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-500">Enter your credentials to continue.</p>
        </div>

        {error && (
          <div role="alert" className="mb-5 border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-gray-700">Email address</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="admin@example.com"
              className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-gray-700">Password</span>
            <div className="flex border border-gray-300 bg-white focus-within:border-green-600 focus-within:ring-1 focus-within:ring-green-600">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3 outline-none"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="border-l border-gray-200 px-4 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </main>
  );
}
