import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext.jsx';
import ThemeSwitcher from '../../components/common/ThemeSwitcher.jsx';

function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Fitur', href: '#fitur' },
    { name: 'Tentang', href: '#tentang' },
  ];

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[var(--kostera-bg)] text-[var(--kostera-text-main)] min-h-screen flex flex-col transition-colors duration-300">
      {/* Navigation */}
      <nav className="bg-[var(--kostera-surface)]/80 backdrop-blur-sm border-b border-[var(--kostera-border)] sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div
              className={`flex items-center gap-2 cursor-pointer ${mobileMenuOpen ? 'hidden' : ''}`}
              onClick={toggleMobileMenu}
            >
              <div className="w-10 h-10 rounded-xl bg-[var(--kostera-primary)] flex items-center justify-center shadow-md">
                <span className="text-[var(--kostera-text-on-primary)] font-bold text-lg">K</span>
              </div>
              <span className="text-xl font-bold text-[var(--kostera-primary)] tracking-tight">Kostera</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[var(--kostera-text-secondary)] text-sm font-medium hover:text-[var(--kostera-primary)] transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a href="/login" className="text-[var(--kostera-text-secondary)] text-sm font-medium hover:text-[var(--kostera-primary)] transition-colors duration-200">
                Masuk
              </a>
              <a href="/register/owner" className="btn-primary text-sm">
                Daftar Owner
              </a>
            </div>

            <ThemeSwitcher />

            <button
              className="md:hidden p-2 text-[var(--kostera-text-secondary)] hover:text-[var(--kostera-primary)] transition-colors duration-200"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[var(--kostera-surface)] border-t border-[var(--kostera-border)] transition-colors duration-300">
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-[var(--kostera-text-secondary)] text-sm font-medium hover:text-[var(--kostera-primary)] py-2 transition-colors duration-200"
                  onClick={toggleMobileMenu}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="/login"
                className="block text-[var(--kostera-text-secondary)] text-sm font-medium hover:text-[var(--kostera-primary)] py-2 transition-colors duration-200"
                onClick={toggleMobileMenu}
              >
                Masuk
              </a>
              <a href="/register/owner" className="btn-primary text-sm w-full text-center">
                Daftar Owner
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative flex-1 pt-12 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--kostera-gray-100)] text-[var(--kostera-primary)] text-xs font-semibold uppercase tracking-wider transition-colors duration-300`}>
                Better Living, Smarter Managing.
              </div>
              <h1 className={`text-5xl md:text-7xl font-bold text-[var(--kostera-text-main)] leading-tight ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700 ease-out`}>
                Kelola Kos Lebih Mudah,<br />
                <span className="text-[var(--kostera-primary)]">Pembayaran Lebih Praktis.</span>
              </h1>
              <p className={`text-lg text-[var(--kostera-text-secondary)] max-w-lg leading-relaxed ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700 ease-out delay-100`}>
                Platform pengelolaan kos yang menghubungkan pemilik kos dan penghuni dalam satu sistem terintegrasi.
                Kelola kamar, tagihan, dan pembayaran dengan lebih efisien.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/register/owner" className="btn-primary px-8 py-3 text-sm font-medium shadow-lg shadow-[var(--kostera-primary)]/25">
                  Mulai Sekarang
                </a>
                <a href="#fitur" className="bg-[var(--kostera-surface)] border border-[var(--kostera-border)] text-[var(--kostera-text-main)] px-8 py-3 rounded-xl font-medium hover:bg-[var(--kostera-bg)] transition-colors duration-200">
                  Pelajari Fitur
                </a>
              </div>
            </div>

            {/* Right Column - Visual Mockup */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--kostera-primary)]/20 to-[var(--kostera-primary)]/20 rounded-2xl blur-[40px] pointer-events-none" />
              <div className="relative bg-[var(--kostera-surface)] rounded-2xl border border-[var(--kostera-border)] shadow-xl overflow-hidden transition-all duration-300">
                <div className="flex items-center justify-between p-6 border-b border-[var(--kostera-gray-100)]">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[var(--kostera-error)]/30" />
                    <div className="w-3 h-3 rounded-full bg-[var(--kostera-warning)]/30" />
                    <div className="w-3 h-3 rounded-full bg-[var(--kostera-success)]/30" />
                  </div>
                  <span className="text-xs font-medium text-[var(--kostera-text-secondary)]">Kostera Dashboard</span>
                </div>
                <div className="p-6 grid grid-cols-2 gap-6">
                  <div className="bg-[var(--kostera-bg)] rounded-xl p-5 border border-[var(--kostera-border)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--kostera-gray-100)] flex items-center justify-center">
                        <span className="text-[var(--kostera-primary)] text-lg font-bold">🏠</span>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--kostera-text-secondary)] font-medium uppercase tracking-wider">Total Kamar</p>
                        <p className="text-2xl font-bold text-[var(--kostera-text-main)] mt-1">24 Kamar</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--kostera-bg)] rounded-xl p-5 border border-[var(--kostera-border)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--kostera-gray-100)] flex items-center justify-center">
                        <span className="text-[var(--kostera-primary)] text-lg font-bold">👥</span>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--kostera-text-secondary)] font-medium uppercase tracking-wider">Penghuni Aktif</p>
                        <p className="text-2xl font-bold text-[var(--kostera-text-main)] mt-1">18 Orang</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--kostera-bg)] rounded-xl p-5 border border-[var(--kostera-border)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--kostera-gray-100)] flex items-center justify-center">
                        <span className="text-[var(--kostera-primary)] text-lg font-bold">💰</span>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--kostera-text-secondary)] font-medium uppercase tracking-wider">Pemasukan Bulanan</p>
                        <p className="text-2xl font-bold text-[var(--kostera-text-main)] mt-1">Rp 12.000.000</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-[var(--kostera-bg)] rounded-xl p-5 border border-[var(--kostera-border)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[var(--kostera-gray-100)] flex items-center justify-center">
                        <span className="text-[var(--kostera-primary)] text-lg font-bold">🧾</span>
                      </div>
                      <div>
                        <p className="text-xs text-[var(--kostera-text-secondary)] font-medium uppercase tracking-wider">Tagihan Belum Lunas</p>
                        <p className="text-2xl font-bold text-[var(--kostera-text-main)] mt-1">3 Tagihan</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 border-t border-[var(--kostera-gray-100)] bg-[var(--kostera-bg)]/50">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[var(--kostera-surface)] shadow-sm flex items-center justify-center border border-[var(--kostera-border)]">
                          <span className="text-[var(--kostera-primary)] text-sm font-bold">🚪</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--kostera-text-main)]">Kamar 101</p>
                          <p className="text-xs text-[var(--kostera-text-secondary)]">Tersedia • Rp 1.500.000/bln</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[var(--kostera-gray-100)] text-[var(--kostera-primary)] text-[10px] font-bold uppercase">Tersedia</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[var(--kostera-surface)] shadow-sm flex items-center justify-center border border-[var(--kostera-border)]">
                          <span className="text-[var(--kostera-primary)] text-sm font-bold">🚪</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--kostera-text-main)]">Kamar 102</p>
                          <p className="text-xs text-[var(--kostera-text-secondary)]">Terisi • Rp 1.600.000/bln</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)] text-[10px] font-bold uppercase">Terisi</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[var(--kostera-surface)] shadow-sm flex items-center justify-center border border-[var(--kostera-border)]">
                          <span className="text-[var(--kostera-primary)] text-sm font-bold">🚪</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--kostera-text-main)]">Kamar 103</p>
                          <p className="text-xs text-[var(--kostera-text-secondary)]">Maintenance • Rp 1.400.000/bln</p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded bg-[var(--kostera-gray-200)] text-[var(--kostera-text-secondary)] text-[10px] font-bold uppercase">Maintenance</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-[var(--kostera-primary)]/20 rounded-full blur-2xl animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="fitur" className="py-20 px-6 bg-[var(--kostera-surface)] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--kostera-text-main)] mb-4">Apa yang Anda Dapatkan</h2>
            <p className="text-[var(--kostera-text-secondary)] max-w-2xl mx-auto">
              Semua yang Anda butuhkan untuk mengelola kos dengan lebih teratur dan terpercaya.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Pengelolaan Kos Lebih Teratur',
                description: 'Kelola kamar, penghuni, dan fasilitas dengan mudah melalui dashboard yang intuitif dan terstruktur.',
                icon: '🏠',
              },
              {
                title: 'Pembayaran Lebih Praktis',
                description: 'Pembuat tagihan otomatis dan simulasi pembayaran online yang memudahkan transaksi antara owner dan tenant.',
                icon: '💳',
              },
              {
                title: 'Informasi Lebih Transparan',
                description: 'Riwayat transaksi, laporan keuangan, dan status pembayaran yang dapat diakses kapan saja dengan jelas.',
                icon: '📊',
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className={`group card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--kostera-primary)] hover:shadow-lg`}
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--kostera-gray-100)] flex items-center justify-center text-[var(--kostera-primary)] text-2xl group-hover:bg-[var(--kostera-primary)] group-hover:text-[var(--kostera-text-on-primary)] transition-colors duration-300 mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-[var(--kostera-text-main)] mb-3">{benefit.title}</h3>
                <p className="text-[var(--kostera-text-secondary)] leading-relaxed text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="tentang" className="py-20 px-6 bg-[var(--kostera-bg)] transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--kostera-text-main)] mb-4">Cara Kerja Kostera</h2>
            <p className="text-[var(--kostera-text-secondary)] max-w-2xl mx-auto">
              Mulai mengelola kos Anda dalam tiga langkah sederhana.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Owner Mendaftar',
                description: 'Buat akun Owner dan atur informasi kos Anda, termasuk nama kos dan detail kamar.',
                icon: '📝',
              },
              {
                step: '02',
                title: 'Buat Invitation Code',
                description: 'Buat undangan digital yang terhubung dengan kamar tertentu dan bagikan kepada calon penghuni.',
                icon: '🔗',
              },
              {
                step: '03',
                title: 'Tenant Mengaktifkan',
                description: 'Penghuni registrasi dengan kode undangan, melihat tagihan, dan membayar secara online.',
                icon: '✅',
              },
            ].map((step, index) => (
              <div key={index} className="flex flex-col items-center gap-4 relative">
                <div className="w-12 h-12 rounded-full bg-[var(--kostera-primary)] text-[var(--kostera-text-on-primary)] flex items-center justify-center text-lg font-bold z-10 relative">
                  {step.step}
                </div>
                <div className="w-10 h-10 rounded-full bg-[var(--kostera-surface)] shadow-lg flex items-center justify-center text-[var(--kostera-primary)] text-xl z-10 relative mt-[-12px]">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--kostera-text-main)] text-center">{step.title}</h3>
                <p className="text-[var(--kostera-text-secondary)] text-sm text-center leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[var(--kostera-primary)] rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1502691876322-905f3959a0c3?w=1920&q=80')] bg-cover bg-center pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--kostera-text-on-primary)] mb-4">
                Mulai Kelola Kos dengan Lebih Mudah
              </h2>
              <p className="text-[var(--kostera-gray-100)] text-lg mb-8 max-w-xl mx-auto">
                Bergabunglah dengan ribuan pemilik kos yang telah mengelola kos mereka dengan lebih terorganisir dan terpercaya.
              </p>
              <a href="/register/owner" className="btn-primary px-10 py-4 text-lg font-medium shadow-lg">
                Daftar Sekarang Gratis
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--kostera-surface)] border-t border-[var(--kostera-border)] py-12 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-[var(--kostera-primary)] flex items-center justify-center">
                  <span className="text-[var(--kostera-text-on-primary)] font-bold text-sm">K</span>
                </div>
                <span className="text-lg font-bold text-[var(--kostera-primary)] tracking-tight">Kostera</span>
              </div>
              <p className="text-[var(--kostera-text-secondary)] text-sm leading-relaxed mb-6">
                Platform pengelolaan kos yang menghubungkan pemilik kos dan penghuni dalam satu sistem terintegrasi.
              </p>
              <p className="text-xs text-[var(--kostera-text-secondary)]">© 2024 Kostera. All rights reserved.</p>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[var(--kostera-text-main)] uppercase tracking-wider mb-6">Produk</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Manajemen Kamar</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Manajemen Penghuni</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Tagihan & Pembayaran</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Laporan Keuangan</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[var(--kostera-text-main)] uppercase tracking-wider mb-6">Perusahaan</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Tentang Kami</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Karir</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Kontak</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Kebijakan Privasi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold text-[var(--kostera-text-main)] uppercase tracking-wider mb-6">Sumber Daya</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Panduan Owner</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Panduan Tenant</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">FAQ</a></li>
                <li><a href="#" className="text-[var(--kostera-text-secondary)] text-sm hover:text-[var(--kostera-primary)] transition-colors duration-200">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[var(--kostera-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--kostera-text-secondary)] text-sm">Kostera — Boarding House Management & Payment Platform</p>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--kostera-gray-400)] hover:text-[var(--kostera-primary)] transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="text-[var(--kostera-gray-400)] hover:text-[var(--kostera-primary)] transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.301 3.495.998.108-.776.417-1.305.762-1.604-2.665-.305-5.467-1.334-7.485-1.334-5.927.476-4.604-2.441-4.604-2.441-4.05-2.773-1.472-2.405-1.472-2.405-2.399-1.674-.104-3.926-.234-5.713.807-2.031-.947-3.556-4.79-.807-6.012L17.42 25c-1.3-.54-2.63-1.05-3.95-1.36-.99-.184-1.998-.265-2.99-.074-2.553-.398-5.44-1.32-7.77-2.18-1.51 3.265 4.894 5.15 9.531 5.15.055-.047.11-.087.164-.134-.675-.62-1.13-1.448-.963-2.379-.088-.612-.14-1.219-.282-1.821-.751.182-1.133.42-1.406 1.118-.024-.196-.06-.384-.08-.576 0-1.408.76-2.698 2.014-3.604.492-.91 1.48-1.521 2.571-1.602-.365-1.168-.595-2.37-.595-3.647 0-1.21.446-2.263 1.195-3.035-.127-.295-.201-.61-.201-.952 0-.467.22-.892.552-1.197-.006-.004-.013-.008-.019-.013-.332.207-.676.39-1.058.522-1.425-.972-2.28-2.273-2.28-3.793 0-.836.298-1.583.828-2.117 0 0 .676-.215 2.206 1.12a14.8 14.8 0 0 1 4.065-.84c.823 0 1.64.105 2.452.312.776-.97 1.625-1.733 2.541-2.192-.733.254-1.518.406-2.348.406-.228 0-.448-.022-.67-.058-.723 1.197-1.144 2.575-1.144 3.977 0 1.365.547 2.587 1.454 3.493-.337-.25-.707-.333-1.083-.333-.446 0-.842.213-1.084.445-1.017 1.342-1.62 2.949-1.412 4.527-.247 1.849.604 3.714 1.949 4.567-2.144.325-4.397 1.48-4.397 1.48a6.67 6.67 0 0 0 2.089 6.329c1.014-.615 2.129-1.137 3.298-1.324-.105-.872-.18-1.761-.18-2.682 0-.584.194-1.137.498-1.617 1.292-1.248 3.04-1.977 4.958-2.011-.566-.123-1.198-.19-1.858-.19-1.975 0-3.579 1.607-3.579 3.586 0 .196.022.389.067.574 1.177-.916 2.72-1.491 4.389-1.595-1.146.885-1.834 2.177-1.834 3.664 0 1.282.636 2.42 1.647 3.086-1.253.215-2.579.342-3.926.342-.256 0-.509-.025-.764-.056 1.497 2.868 4.754 4.807 8.258 4.807 9.886 0 15.288-8.196 15.288-15.288 0-.232-.006-.464-.014-.694.597-.435 1.182-.888 1.747-1.367z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;