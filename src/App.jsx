import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import OwnerLayout from './layouts/OwnerLayout.jsx';
import TenantLayout from './layouts/TenantLayout.jsx';
import HomePage from './pages/public/HomePage.jsx';
import LoginPage from './pages/public/LoginPage.jsx';
import RegisterOwnerPage from './pages/public/RegisterOwnerPage.jsx';
import RegisterTenantPage from './pages/public/RegisterTenantPage.jsx';
import ForgotPasswordPage from './pages/public/ForgotPasswordPage.jsx';
import OwnerDashboard from './pages/owner/OwnerDashboard.jsx';
import OwnerKamar from './pages/owner/OwnerKamar.jsx';
import OwnerPenghuni from './pages/owner/OwnerPenghuni.jsx';
import OwnerPembayaran from './pages/owner/OwnerPembayaran.jsx';
import OwnerKeuangan from './pages/owner/OwnerKeuangan.jsx';
import OwnerLaporanKeuangan from './pages/owner/OwnerLaporanKeuangan.jsx';
import OwnerPengaturan from './pages/owner/OwnerPengaturan.jsx';
import TenantDashboard from './pages/tenant/TenantDashboard.jsx';
import TenantTagihan from './pages/tenant/TenantTagihan.jsx';
import TenantPembayaran from './pages/tenant/TenantPembayaran.jsx';
import TenantRiwayat from './pages/tenant/TenantRiwayat.jsx';
import TenantProfil from './pages/tenant/TenantProfil.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

function AppRouter() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes - Landing Page & Auth */}
          <Route path="/" element={<AuthLayout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register/owner" element={<RegisterOwnerPage />} />
            <Route path="register/tenant" element={<RegisterTenantPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* Owner Routes - Portal Owner */}
          <Route path="/owner/dashboard" element={<OwnerLayout />}>
            <Route index element={<OwnerDashboard />} />
            <Route path="kamar" element={<OwnerKamar />} />
            <Route path="penghuni" element={<OwnerPenghuni />} />
            <Route path="pembayaran" element={<OwnerPembayaran />} />
            <Route path="keuangan" element={<OwnerKeuangan />} />
            <Route path="laporan-keuangan" element={<OwnerLaporanKeuangan />} />
            <Route path="pengaturan" element={<OwnerPengaturan />} />
          </Route>

          {/* Tenant Routes - Portal Tenant */}
          <Route path="/tenant/dashboard" element={<TenantLayout />}>
            <Route index element={<TenantDashboard />} />
            <Route path="tagihan" element={<TenantTagihan />} />
            <Route path="pembayaran" element={<TenantPembayaran />} />
            <Route path="riwayat" element={<TenantRiwayat />} />
            <Route path="profil" element={<TenantProfil />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default AppRouter;