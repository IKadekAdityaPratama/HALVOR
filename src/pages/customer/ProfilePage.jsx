import { useEffect, useState } from 'react';
import { User, MapPin, Trash2, Check } from 'lucide-react';
import apiClient from '../../api/client';
import { useAuthStore } from '../../store/useAuthStore';
import { useNotification } from '../../context/NotificationContext';

export default function ProfilePage() {
  const { user, fetchMe } = useAuthStore();
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [passwords, setPasswords] = useState({ current_password: '', password: '', password_confirmation: '' });
  const [addresses, setAddresses] = useState([]);
  const [addrForm, setAddrForm] = useState({
    label: 'Rumah',
    recipient_name: '',
    recipient_phone: '',
    province: '',
    city: '',
    district: '',
    postal_code: '',
    street_address: '',
  });
  const { notify } = useNotification();

  const loadAddresses = () => {
    apiClient.get('/addresses').then((res) => setAddresses(res.data.data || []));
  };

  useEffect(() => {
    fetchMe().then((u) => {
      if (u) setProfile({ name: u.name, phone: u.phone || '' });
    });
    loadAddresses();
  }, [fetchMe]);

  const updateProfile = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put('/auth/profile', profile);
      await fetchMe();
      notify('Profil diperbarui.', 'success');
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal memperbarui profil.', 'error');
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put('/auth/password', passwords);
      setPasswords({ current_password: '', password: '', password_confirmation: '' });
      notify('Password berhasil diubah.', 'success');
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal mengubah password.', 'error');
    }
  };

  const addAddress = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/addresses', addrForm);
      setAddrForm({
        label: 'Rumah', recipient_name: '', recipient_phone: '', province: '',
        city: '', district: '', postal_code: '', street_address: '',
      });
      loadAddresses();
      notify('Alamat baru ditambahkan.', 'success');
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menambah alamat.', 'error');
    }
  };

  const setDefault = async (id) => {
    await apiClient.patch(`/addresses/${id}/default`);
    loadAddresses();
    notify('Alamat utama diperbarui.', 'info');
  };

  const removeAddress = async (id) => {
    await apiClient.delete(`/addresses/${id}`);
    loadAddresses();
    notify('Alamat dihapus.', 'info');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-hairline pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-hover">Account & Delivery</p>
        <h1 className="font-display text-4xl text-charcoal mt-1">Profil & Buku Alamat</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form onSubmit={updateProfile} className="bg-ivory-card border border-hairline p-6 space-y-4">
          <h2 className="font-display text-2xl inline-flex items-center gap-2 border-b border-hairline pb-3 w-full">
            <User className="w-5 h-5 text-champagne" /> Informasi Akun
          </h2>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Email</label>
            <input disabled value={user?.email || ''} className="w-full px-3 py-2 text-sm bg-ivory/60 border border-hairline text-taupe" />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Nama Lengkap</label>
            <input required value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className="w-full px-3 py-2 text-sm bg-ivory border border-hairline" />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Telepon</label>
            <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="w-full px-3 py-2 text-sm bg-ivory border border-hairline" />
          </div>
          <button type="submit" className="px-6 py-2.5 bg-obsidian text-ivory text-xs uppercase tracking-wider">
            Simpan Profil
          </button>
        </form>

        <form onSubmit={changePassword} className="bg-ivory-card border border-hairline p-6 space-y-4">
          <h2 className="font-display text-2xl border-b border-hairline pb-3">Keamanan Password</h2>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Password Saat Ini</label>
            <input type="password" required value={passwords.current_password} onChange={(e) => setPasswords({ ...passwords, current_password: e.target.value })} className="w-full px-3 py-2 text-sm bg-ivory border border-hairline" />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Password Baru</label>
            <input type="password" required minLength={8} value={passwords.password} onChange={(e) => setPasswords({ ...passwords, password: e.target.value })} className="w-full px-3 py-2 text-sm bg-ivory border border-hairline" />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Konfirmasi Password Baru</label>
            <input type="password" required minLength={8} value={passwords.password_confirmation} onChange={(e) => setPasswords({ ...passwords, password_confirmation: e.target.value })} className="w-full px-3 py-2 text-sm bg-ivory border border-hairline" />
          </div>
          <button type="submit" className="px-6 py-2.5 border border-charcoal text-xs uppercase tracking-wider hover:bg-charcoal hover:text-ivory">
            Ubah Password
          </button>
        </form>
      </div>

      {/* Addresses */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl inline-flex items-center gap-2">
            <MapPin className="w-5 h-5 text-champagne" /> Daftar Alamat Tersimpan
          </h2>
          {addresses.map((addr) => (
            <div key={addr.id} className="bg-ivory-card border border-hairline p-5 flex items-start justify-between gap-4">
              <div className="text-xs space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-charcoal">{addr.label}</span>
                  {addr.is_default && (
                    <span className="px-2 py-0.5 bg-champagne/20 border border-champagne text-[10px] uppercase tracking-wider">Utama</span>
                  )}
                </div>
                <p className="text-charcoal">{addr.recipient_name} · {addr.recipient_phone}</p>
                <p className="text-taupe">
                  {addr.street_address}, {addr.district}, {addr.city}, {addr.province} {addr.postal_code}
                </p>
              </div>
              <div className="flex gap-2">
                {!addr.is_default && (
                  <button type="button" onClick={() => setDefault(addr.id)} className="p-2 border border-hairline hover:border-champagne" title="Jadikan Utama">
                    <Check className="w-3.5 h-3.5" />
                  </button>
                )}
                <button type="button" onClick={() => removeAddress(addr.id)} className="p-2 border border-hairline hover:border-burgundy text-taupe hover:text-burgundy" title="Hapus">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={addAddress} className="lg:col-span-5 bg-ivory-card border border-hairline p-6 space-y-3 text-xs">
          <h3 className="font-display text-2xl border-b border-hairline pb-2">Tambah Alamat Baru</h3>
          <input required placeholder="Label (Rumah / Kantor)" value={addrForm.label} onChange={(e) => setAddrForm({ ...addrForm, label: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <input required placeholder="Nama Penerima" value={addrForm.recipient_name} onChange={(e) => setAddrForm({ ...addrForm, recipient_name: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <input required placeholder="Telepon Penerima" value={addrForm.recipient_phone} onChange={(e) => setAddrForm({ ...addrForm, recipient_phone: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="Provinsi" value={addrForm.province} onChange={(e) => setAddrForm({ ...addrForm, province: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
            <input required placeholder="Kota" value={addrForm.city} onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="Kecamatan" value={addrForm.district} onChange={(e) => setAddrForm({ ...addrForm, district: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
            <input required placeholder="Kode Pos" value={addrForm.postal_code} onChange={(e) => setAddrForm({ ...addrForm, postal_code: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
          </div>
          <textarea required rows={2} placeholder="Alamat Jalan Lengkap" value={addrForm.street_address} onChange={(e) => setAddrForm({ ...addrForm, street_address: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <button type="submit" className="w-full py-2.5 bg-obsidian text-ivory uppercase tracking-wider">
            Simpan Alamat
          </button>
        </form>
      </div>
    </div>
  );
}
