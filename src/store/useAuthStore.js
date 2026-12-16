import { create } from 'zustand';

const USER_KEY = 'halvor_demo_user_v1';

const DEMO_USERS = [
  { id: 1, name: 'Atelier Master HALVOR', email: 'admin@halvor.id', role: 'admin', phone: '+62 811-9000-1001' },
  { id: 2, name: 'Aurelia Pratama', email: 'customer@halvor.id', role: 'customer', phone: '+62 812-8800-2020' },
];

function loadUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const useAuthStore = create((set) => ({
  user: loadUser(),
  loading: false,

  login: async (email) => {
    const found =
      DEMO_USERS.find((u) => u.email.toLowerCase() === email.trim().toLowerCase()) || {
        id: Date.now(),
        name: email.split('@')[0] || 'Member HALVOR',
        email: email.trim(),
        role: email.toLowerCase().includes('admin') ? 'admin' : 'customer',
      };
    localStorage.setItem(USER_KEY, JSON.stringify(found));
    set({ user: found });
    return found;
  },

  register: async (payload) => {
    const user = {
      id: Date.now(),
      name: payload.name,
      email: payload.email,
      phone: payload.phone || '',
      role: 'customer',
    };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    set({ user });
    return user;
  },

  logout: async () => {
    localStorage.removeItem(USER_KEY);
    set({ user: null });
  },
}));
