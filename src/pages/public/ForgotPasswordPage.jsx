import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';
import ThemeSwitcher from '../../components/common/ThemeSwitcher.jsx';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { Mail, Phone } from 'lucide-react';

function ForgotPasswordPage() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({ email: '', phone: '' });
  const [method, setMethod] = useState('email');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('email');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    let valid = true;

    if (method === 'email' && !formData.email) {
      newErrors.email = 'Email wajib diisi';
      valid = false;
    }
    if (method === 'phone' && !formData.phone) {
      newErrors.phone = 'Nomor HP wajib diisi';
      valid = false;
    }

    setErrors(newErrors);
    return { valid, newErrors };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, newErrors } = validateForm();
    if (!valid) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[var(--kostera-bg)] text-[var(--kostera-text-main)] overflow-x-hidden flex flex-col">
      <div className="hidden lg:flex lg:w-full lg:h-screen lg:px-0">
        <div className="relative lg:w-1/2 lg:h-full lg:overflow-hidden">
          <div className="relative w-full h-full">
            <img
              src="/assets/gambar kos.jpeg"
              alt="Kostera Kos"
              className="w-full h-full object-cover opacity-60 lg:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#075B38]/60 to-[#0B7247]/60" />
          </div>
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
          <div className="absolute bottom-8 left-8 lg:bottom-12 lg:left-12 z-10 max-w-xs">
            <h3 className="text-white font-bold text-lg lg:text-3xl mb-2">
              Lupa Password?
            </h3>
            <p className="text-white/90 text-xs lg:text-sm">
              Masukkan alamat email Anda untuk menerima instruksi reset kata sandi.
            </p>
          </div>
        </div>

        <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center px-6 py-8 lg:p-12">
          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--kostera-primary)] flex items-center justify-center text-[var(--kostera-text-on-primary)] text-2xl font-bold mb-6">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-[var(--kostera-text-main)] mb-4">
                Tautan Direset Terkirim
              </h3>
              <p className="text-[var(--kostera-text-secondary)] text-lg mb-6">
                Tautan reset kata sandi telah dikirim ke email Anda. Silakan cek
                inbox dan ikuti langkah berikutnya.
              </p>
              <Button variant="primary" fullWidth className="mt-4" onClick={() => {
                setSuccess(false);
                window.location.href = '/login';
              }}>
                Kembali ke Masuk
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col space-y-4">
                <h3 className="text-lg font-bold text-[var(--kostera-text-main)] mb-4">
                  Pilih Metode Pemulihan
                </h3>

                <div className="space-y-2">
                  <button
                    key="email"
                    onClick={() => setActiveTab('email')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-200 ${
                      activeTab === 'email'
                        ? 'bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)]'
                        : 'bg-transparent text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)]'
                    }`}
                  >
                    <span className="text-[var(--kostera-primary)] font-medium">Email</span>
                  </button>
                  <button
                    key="phone"
                    onClick={() => setActiveTab('phone')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-200 ${
                      activeTab === 'phone'
                        ? 'bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)]'
                        : 'bg-transparent text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)]'
                    }`}
                  >
                    <span className="text-[var(--kostera-primary)] font-medium">Nomor HP</span>
                  </button>
                </div>

                <Input
                  label={activeTab === 'email' ? 'Email' : 'Nomor HP'}
                  type={activeTab === 'email' ? 'email' : 'tel'}
                  placeholder={activeTab === 'email' ? 'masukkan@email.com' : '08123456789'}
                  value={formData.email}
                  onChange={handleInputChange}
                  error={!!errors.email}
                  errorText={errors.email}
                  required
                />

                <Button type="submit" variant="primary" fullWidth loading={loading} disabled={loading}>
                  {loading ? 'Memproses...' : 'Kirim Instruksi'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="lg:hidden flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 animate-fade-in">
          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--kostera-primary)] flex items-center justify-center text-[var(--kostera-text-on-primary)] text-2xl font-bold mb-6">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-[var(--kostera-text-main)] mb-4">
                Tautan Direset Terkirim
              </h3>
              <p className="text-[var(--kostera-text-secondary)] text-lg mb-6">
                Tautan reset kata sandi telah dikirim ke email Anda. Silakan cek
                inbox dan ikuti langkah berikutnya.
              </p>
              <Button variant="primary" fullWidth className="mt-4" onClick={() => {
                setSuccess(false);
                window.location.href = '/login';
              }}>
                Kembali ke Masuk
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-bold text-[var(--kostera-text-main)] mb-4">
                Pilih Metode Pemulihan
              </h3>

              <div className="space-y-2">
                <button
                  key="email"
                  onClick={() => setActiveTab('email')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-200 ${
                    activeTab === 'email'
                      ? 'bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)]'
                      : 'bg-transparent text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)]'
                  }`}
                >
                  Email
                </button>
                <button
                  key="phone"
                  onClick={() => setActiveTab('phone')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-200 ${
                    activeTab === 'phone'
                      ? 'bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)]'
                      : 'bg-transparent text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)]'
                  }`}
                >
                  Nomor HP
                </button>
              </div>

              <Input
                label={activeTab === 'email' ? 'Email' : 'Nomor HP'}
                type={activeTab === 'email' ? 'email' : 'tel'}
                placeholder={activeTab === 'email' ? 'masukkan@email.com' : '08123456789'}
                value={formData.email}
                onChange={handleInputChange}
                error={!!errors.email}
                errorText={errors.email}
                required
              />

              <Button type="submit" variant="primary" fullWidth loading={loading} disabled={loading}>
                {loading ? 'Memproses...' : 'Kirim Instruksi'}
              </Button>
            </form>
          )}
          <div className="text-center text-sm text-[var(--kostera-text-secondary)]">
            <p>
              Belum punya akun?{' '}
              <a href="/register/owner" className="text-[var(--kostera-primary)] font-medium hover:underline">
                Daftar Owner
              </a>
            </p>
            <p>
              Lupa nama pengguna?{' '}
              <a href="/login" className="text-[var(--kostera-primary)] font-medium hover:underline">
                Kembali ke Masuk
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;