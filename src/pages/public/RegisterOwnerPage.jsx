import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';
import ThemeSwitcher from '../../components/common/ThemeSwitcher.jsx';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

function RegisterOwnerPage() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    kosName: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateRegister = () => {
    const newErrors = {};
    let valid = true;

    if (!formData.fullName) {
      newErrors.fullName = 'Nama lengkap wajib diisi';
      valid = false;
    }

    if (!formData.email) {
      newErrors.email = 'Email wajib diisi';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
      valid = false;
    }

    if (!formData.phone) {
      newErrors.phone = 'Nomor HP wajib diisi';
      valid = false;
    } else if (!/^[\d+\s-]+$/.test(formData.phone)) {
      newErrors.phone = 'Format nomor HP tidak valid';
      valid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password wajib diisi';
      valid = false;
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password minimal 8 karakter';
      valid = false;
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Konfirmasi password wajib diisi';
      valid = false;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Password tidak cocok';
      valid = false;
    }

    if (!formData.kosName) {
      newErrors.kosName = 'Nama kos wajib diisi';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateRegister()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.location.href = '/owner/dashboard';
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--kostera-bg)] text-[var(--kostera-text-main)] overflow-x-hidden flex flex-col">
      {/* Desktop Split-Screen */}
      <div className="hidden lg:flex lg:w-full lg:h-screen lg:px-0">
        {/* Left: Visual Branding (45%) */}
        <div className="relative lg:w-1/2 lg:h-full lg:overflow-hidden">
          <div className="relative w-full h-full">
            <img
              src="/assets/gambar kos.jpeg"
              alt="Kostera Kos"
              className="w-full h-full object-cover opacity-60 lg:opacity-70"
            />
            {/* Dark green overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#075B38]/60 to-[#0B7247]/60" />
          </div>
          {/* Brand Info at top-left */}
          <div className="absolute top-6 left-6 lg:top-8 lg:left-10 z-10">
            <div className="flex items-center gap-2 mb-3 lg:mb-4">
              <div className="w-8 h-8 rounded-lg bg-white/90 flex items-center justify-center">
                <span className="text-[#075B38] font-bold text-lg">K</span>
              </div>
              <span className="text-white font-bold tracking-tight text-sm lg:text-xl">Kostera</span>
            </div>
            <p className="text-white/90 text-sm lg:text-base">
              Better Living, Smarter Managing.
            </p>
          </div>
          {/* Headline at bottom-left */}
          <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 z-10 max-w-xs">
            <h3 className="text-white font-bold text-lg lg:text-3xl mb-2">
              Mulai Kelola Kos dengan Kostera
            </h3>
            <p className="text-white/90 text-xs lg:text-sm">
              Buat akun dan nikmati kemudahane mengelola kamar, penghuni, tagihan.
            </p>
          </div>
        </div>

        {/* Right: Registration Form (55%) */}
        <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center px-6 py-8 lg:p-12">
          <div className="w-full max-w-md space-y-6 animate-fade-in">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--kostera-text-main)] mb-2">
                Daftar Akun Owner
              </h2>
              <p className="text-[var(--kostera-text-secondary)] text-sm lg:text-base">
                Buat akun Owner dan nikmati kemudahan mengelola kamar, penghuni, tagihan, serta keuangan kos dalam satu platform.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="fullName"
                label="Nama Lengkap"
                type="text"
                placeholder="Nama Lengkap"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                error={!!errors.fullName}
                errorText={errors.fullName}
                required
              />
              <Input
                id="email"
                label="Email"
                type="email"
                placeholder="masukkan@email.com"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                error={!!errors.email}
                errorText={errors.email}
                required
              />
              <Input
                id="phone"
                label="Nomor HP"
                type="tel"
                placeholder="08123456789"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                error={!!errors.phone}
                errorText={errors.phone}
                required
              />
              <div className="relative">
                <Input
                  id="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  error={!!errors.password}
                  errorText={errors.password}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] transition-colors"
                >
                  {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                </button>
              </div>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  label="Konfirmasi Password"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  error={!!errors.confirmPassword}
                  errorText={errors.confirmPassword}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] transition-colors"
                >
                  {showConfirm ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                </button>
              </div>
              <Input
                id="kosName"
                label="Nama Kos"
                type="text"
                placeholder="Nama Kost/Kosan"
                name="kosName"
                value={formData.kosName}
                onChange={handleInputChange}
                error={!!errors.kosName}
                errorText={errors.kosName}
                required
              />
              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                disabled={loading}
              >
                {loading ? 'Membuat akun...' : 'Daftar Owner'}
              </Button>
            </form>

            <p className="text-center text-sm text-[var(--kostera-text-secondary)] mt-6">
              Sudah punya akun?{' '}
              <a href="/login" className="text-[var(--kostera-primary)] font-medium hover:underline">
                Masuk
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Single Column */}
      <div className="lg:hidden flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--kostera-text-main)] mb-2">
              Daftar Akun Owner
            </h2>
            <p className="text-[var(--kostera-text-secondary)] text-sm">
              Buat akun Owner dan nikmati kemudahan mengelola kamar, penghuni, tagihan, serta keuangan kos dalam satu platform.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="fullName"
              label="Nama Lengkap"
              type="text"
              placeholder="Nama Lengkap"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              error={!!errors.fullName}
              errorText={errors.fullName}
              required
            />
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="masukkan@email.com"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              error={!!errors.email}
              errorText={errors.email}
              required
            />
            <Input
              id="phone"
              label="Nomor HP"
              type="tel"
              placeholder="08123456789"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              error={!!errors.phone}
              errorText={errors.phone}
              required
            />
            <div className="relative">
              <Input
                id="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                error={!!errors.password}
                errorText={errors.password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] transition-colors"
              >
                {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </button>
            </div>
            <div className="relative">
              <Input
                id="confirmPassword"
                label="Konfirmasi Password"
                type={showConfirm ? 'text' : 'password'}
                placeholder="••••••••"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                error={!!errors.confirmPassword}
                errorText={errors.confirmPassword}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] transition-colors"
              >
                {showConfirm ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </button>
            </div>
            <Input
              id="kosName"
              label="Nama Kos"
              type="text"
              placeholder="Nama Kost/Kosan"
              name="kosName"
              value={formData.kosName}
              onChange={handleInputChange}
              error={!!errors.kosName}
              errorText={errors.kosName}
              required
            />
            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              disabled={loading}
            >
              {loading ? 'Membuat akun...' : 'Daftar Owner'}
            </Button>
          </form>

          <p className="text-center text-sm text-[var(--kostera-text-secondary)] mt-6">
            Sudah punya akun?{' '}
            <a href="/login" className="text-[var(--kostera-primary)] font-medium hover:underline">
              Masuk
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterOwnerPage;