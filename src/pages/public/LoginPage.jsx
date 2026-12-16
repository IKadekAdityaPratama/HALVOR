import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useNotification } from '../../context/NotificationContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuthStore();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      notify(`Selamat datang kembali, ${user.name}.`, 'success');
      if (user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(location.state?.from || '/', { replace: true });
      }
    } catch (err) {
      notify(err.response?.data?.message || 'Login gagal. Periksa email dan password.', 'error');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-ivory-card border border-hairline p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-hover">HALVOR Member Access</p>
          <h1 className="font-display text-4xl text-charcoal">Masuk ke Atelier</h1>
          <p className="text-xs text-taupe">Kelola formula, konsultasi AI, dan pesanan parfum Anda.</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1.5">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1.5">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-obsidian text-ivory text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        {/* Demo Quick Fill */}
        <div className="border-t border-hairline pt-4 space-y-2">
          <p className="text-[10px] uppercase tracking-wider text-taupe text-center">Akun Uji Lokal</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setEmail('customer@halvor.id');
                setPassword('CustomerHalvor123!');
              }}
              className="py-1.5 px-2 text-[11px] border border-hairline hover:border-champagne text-charcoal"
            >
              Isi Customer Demo
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail('admin@halvor.id');
                setPassword('AdminHalvor123!');
              }}
              className="py-1.5 px-2 text-[11px] border border-hairline hover:border-champagne text-charcoal"
            >
              Isi Admin Demo
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-taupe">
          Belum memiliki akun?{' '}
          <Link to="/register" className="text-charcoal font-semibold underline hover:text-champagne-hover">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
}
