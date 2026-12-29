import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';
import ThemeSwitcher from '../../components/common/ThemeSwitcher.jsx';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

function LoginPage() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [method, setMethod] = useState('email');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [phoneData, setPhoneData] = useState({ phone: '', otp: '' });
  const [phoneStep, setPhoneStep] = useState('input');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handlePhoneChange = (e) => {
    const { name, value } = e.target;
    setPhoneData((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmailLogin = () => {
    const newErrors = { email: '', password: '' };
    let valid = true;
    if (!formData.email) {
      newErrors.email = 'Email wajib diisi';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
      valid = false;
    }
    if (!formData.password) {
      newErrors.password = 'Password wajib diisi';
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (method === 'email') {
      if (!validateEmailLogin()) return;
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        window.location.href = '/owner/dashboard';
      }, 1500);
    } else if (method === 'phone' && phoneStep === 'input') {
      if (!phoneData.phone) {
        setPhoneData((prev) => ({ ...prev, phone: '' }));
        return;
      }
      setPhoneStep('otp');
    } else if (method === 'phone' && phoneStep === 'otp') {
      if (!phoneData.otp) return;
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        window.location.href = '/owner/dashboard';
      }, 1500);
    }
  };

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    setTimeout(() => {
      setGoogleLoading(false);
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
              Kelola Kos dengan Lebih Mudah
            </h3>
            <p className="text-white/90 text-xs lg:text-sm">
              Manajemen kos terintegrasi dengan sistem pembayaran modern.
            </p>
          </div>
        </div>

        {/* Right: Authentication Form (55%) */}
        <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center px-6 py-8 lg:p-12">
          <div className="w-full max-w-md space-y-6 animate-fade-in">
            <div className="text-center">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[var(--kostera-primary)] flex items-center justify-center shadow-md">
                  <span className="text-[var(--kostera-text-on-primary)] font-bold text-lg">K</span>
                </div>
                <span className="text-xl font-bold text-[var(--kostera-primary)] tracking-tight">Kostera</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--kostera-text-main)] mb-2">
                Selamat Datang Kembali!
              </h2>
              <p className="text-[var(--kostera-text-secondary)] text-sm lg:text-base">
                Masuk ke akun Kostera dan kelola operasional kos dengan lebih mudah.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                variant="google"
                fullWidth
                onClick={handleGoogleLogin}
                disabled={googleLoading}
                className="flex items-center justify-center gap-3"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.25 1.16-.95 2.14-1.93 2.76v2.87h3.56c3.11-1.48 5.22-4.8 5.22-8.87z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.87c-.98.62-2.19.97-3.55.97-2.86 0-5.29-1.93-5.94-4.63H3.14v2.87c0 2.86 1.93 5.28 4.63 5.94z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.25-.62-.4-1.33-.4-2.08s.15-1.46.4-2.08l4.12-2.36c.62-.36 1.25-.56 1.93-.56s1.31.2 1.93.56l4.12 2.36c.25.62.4 1.33.4 2.08s-.15 1.46-.4 2.08l-4.12 2.36c-.62.36-1.25.56-1.93.56s-1.31-.2-1.93-.56z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.57 4.21 1.64l3.15-3.15C17.44 2.09 14.85 1 12 1 7.16 1 3.14 4.26 2.14 7.87h2.87c.65-2.7 3.08-4.63 5.94-4.63 1.36 0 2.57.35 3.55.97v-2.87c-1.7-.6-3.68-.97-5.94-.97z"
                  />
                </svg>
                {googleLoading ? 'Memproses...' : 'Lanjutkan dengan Google'}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-[var(--kostera-border)]"></span>
                </div>
                <span className="relative px-4 text-xs font-medium text-[var(--kostera-text-secondary)] bg-[var(--kostera-bg)]">
                  atau masuk dengan
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {method === 'email' ? (
                  <>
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
                    <Button
                      type="submit"
                      variant="primary"
                      fullWidth
                      loading={loading}
                      disabled={loading}
                    >
                      {loading ? 'Memproses...' : 'Masuk'}
                    </Button>
                  </>
                ) : (
                  <>
                    {phoneStep === 'input' ? (
                      <>
                        <Input
                          id="phone"
                          label="Nomor HP"
                          type="tel"
                          placeholder="08123456789"
                          name="phone"
                          value={phoneData.phone}
                          onChange={handlePhoneChange}
                          required
                        />
                        <Button
                          onClick={() => handleSubmit(new Event('submit'))}
                          variant="primary"
                          fullWidth
                          disabled={loading}
                        >
                          Kirim Kode OTP
                        </Button>
                        <p className="text-xs text-center text-[var(--kostera-text-secondary)]">
                          Kode akan dikirim via SMS simulasi
                        </p>
                      </>
                    ) : (
                      <>
                        <Input
                          id="otp"
                          label="Kode OTP"
                          type="text"
                          placeholder="123456"
                          maxLength="6"
                          name="otp"
                          value={phoneData.otp}
                          onChange={handlePhoneChange}
                          required
                        />
                        <Button
                          onClick={() => handleSubmit(new Event('submit'))}
                          variant="primary"
                          fullWidth
                          disabled={loading}
                          loading={loading}
                        >
                          {loading ? 'Memverifikasi...' : 'Verifikasi Kode'}
                        </Button>
                        <button
                          onClick={() => setPhoneStep('input')}
                          variant="ghost"
                          fullWidth
                          className="text-sm"
                        >
                          Kembali ke input nomor
                        </button>
                      </>
                    )}
                  </>
                )}
              </form>

              <p className="text-center text-sm text-[var(--kostera-text-secondary)] mt-6">
                Belum punya akun?{' '}
                <a
                  href="/register/owner"
                  className="text-[var(--kostera-primary)] font-medium hover:underline"
                >
                  Daftar sebagai Owner
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Single Column */}
      <div className="lg:hidden flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          <div className="text-center mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[var(--kostera-primary)] flex items-center justify-center">
                <span className="text-[var(--kostera-text-on-primary)] font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold text-[var(--kostera-primary)] tracking-tight">Kostera</span>
            </div>
            <h2 className="text-2xl font-bold text-[var(--kostera-text-main)] mb-2">
              Selamat Datang Kembali!
            </h2>
            <p className="text-[var(--kostera-text-secondary)] text-sm">
              Masuk ke akun Kostera dan kelola operasional kos dengan lebih mudah.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              variant="google"
              fullWidth
              onClick={handleGoogleLogin}
              disabled={googleLoading}
              className="flex items-center justify-center gap-3"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.25 1.16-.95 2.14-1.93 2.76v2.87h3.56c3.11-1.48 5.22-4.8 5.22-8.87z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.87c-.98.62-2.19.97-3.55.97-2.86 0-5.29-1.93-5.94-4.63H3.14v2.87c0 2.86 1.93 5.28 4.63 5.94z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.25-.62-.4-1.33-.4-2.08s.15-1.46.4-2.08l4.12-2.36c.62-.36 1.25-.56 1.93-.56s1.31.2 1.93.56l4.12 2.36c.25.62.4 1.33.4 2.08s-.15 1.46-.4 2.08l-4.12 2.36c-.62.36-1.25.56-1.93.56s-1.31-.2-1.93-.56z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.57 4.21 1.64l3.15-3.15C17.44 2.09 14.85 1 12 1 7.16 1 3.14 4.26 2.14 7.87h2.87c.65-2.7 3.08-4.63 5.94-4.63 1.36 0 2.57.35 3.55.97v-2.87c-1.7-.6-3.68-.97-5.94-.97z"
                />
              </svg>
              {googleLoading ? 'Memproses...' : 'Lanjutkan dengan Google'}
            </Button>

            <form onSubmit={handleSubmit} className="space-y-4">
              {method === 'email' ? (
                <>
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
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    loading={loading}
                    disabled={loading}
                  >
                    {loading ? 'Memproses...' : 'Masuk'}
                  </Button>
                </>
              ) : (
                <>
                  {phoneStep === 'input' ? (
                    <>
                      <Input
                        id="phone"
                        label="Nomor HP"
                        type="tel"
                        placeholder="08123456789"
                        name="phone"
                        value={phoneData.phone}
                        onChange={handlePhoneChange}
                        required
                      />
                      <Button
                        onClick={() => handleSubmit(new Event('submit'))}
                        variant="primary"
                        fullWidth
                        disabled={loading}
                      >
                        Kirim Kode OTP
                      </Button>
                      <p className="text-xs text-center text-[var(--kostera-text-secondary)]">
                        Kode akan dikirim via SMS simulasi
                      </p>
                    </>
                  ) : (
                    <>
                      <Input
                        id="otp"
                        label="Kode OTP"
                        type="text"
                        placeholder="123456"
                        maxLength="6"
                        name="otp"
                        value={phoneData.otp}
                        onChange={handlePhoneChange}
                        required
                      />
                      <Button
                        onClick={() => handleSubmit(new Event('submit'))}
                        variant="primary"
                        fullWidth
                        disabled={loading}
                        loading={loading}
                      >
                        {loading ? 'Memverifikasi...' : 'Verifikasi Kode'}
                      </Button>
                      <button
                        onClick={() => setPhoneStep('input')}
                        variant="ghost"
                        fullWidth
                        className="text-sm"
                      >
                        Kembali ke input nomor
                      </button>
                    </>
                  )}
                </>
              )}
            </form>

            <p className="text-center text-sm text-[var(--kostera-text-secondary)] mt-4">
              Belum punya akun?{' '}
              <a
                href="/register/owner"
                className="text-[var(--kostera-primary)] font-medium hover:underline"
              >
                Daftar sebagai Owner
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;