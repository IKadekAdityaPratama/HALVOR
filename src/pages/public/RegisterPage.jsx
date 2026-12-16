import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useNotification } from '../../context/NotificationContext';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
  });
  const { register, loading } = useAuthStore();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      notify('Registrasi berhasil. Selamat datang di HALVOR.', 'success');
      navigate('/');
    } catch (err) {
      const errors = err.response?.data?.errors;
      const firstErr = errors ? Object.values(errors)[0]?.[0] : null;
      notify(firstErr || err.response?.data?.message || 'Registrasi gagal.', 'error');
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-ivory-card border border-hairline p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-hover">Join HALVOR Atelier</p>
          <h1 className="font-display text-4xl text-charcoal">Buat Akun Baru</h1>
          <p className="text-xs text-taupe">Mulai konsultasi aroma dan racik signature scent Anda.</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Nama Lengkap</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Nomor Telepon</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+62 812..."
              className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Konfirmasi</label>
              <input
                type="password"
                required
                minLength={8}
                value={form.password_confirmation}
                onChange={(e) => setForm({ ...form, password_confirmation: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-hairline focus:border-champagne outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-obsidian text-ivory text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors disabled:opacity-50"
          >
            {loading ? 'Mendaftarkan...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="text-center text-xs text-taupe">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-charcoal font-semibold underline hover:text-champagne-hover">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
