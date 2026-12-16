import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import CustomerLayout from './components/layout/CustomerLayout';

import HomePage from './pages/public/HomePage';
import ShopPage from './pages/public/ShopPage';
import ProductDetailPage from './pages/public/ProductDetailPage';
import AboutPage from './pages/public/AboutPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

import ConsultantPage from './pages/customer/ConsultantPage';
import ConsultationHistoryPage from './pages/customer/ConsultationHistoryPage';
import CustomLabPage from './pages/customer/CustomLabPage';
import MyFormulasPage from './pages/customer/MyFormulasPage';
import CartPage from './pages/customer/CartPage';
import MyOrdersPage from './pages/customer/MyOrdersPage';
import AdminPortalPage from './pages/admin/AdminPortalPage';

export default function App() {
  return (
    <NotificationProvider>
      <HashRouter>
        <Routes>
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/search" element={<ShopPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/consultant" element={<ConsultantPage />} />
            <Route path="/consultations" element={<ConsultationHistoryPage />} />
            <Route path="/lab" element={<CustomLabPage />} />
            <Route path="/my-formulas" element={<MyFormulasPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </NotificationProvider>
  );
}
