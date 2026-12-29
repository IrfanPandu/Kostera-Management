function RegisterTenantPage() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen flex items-center justify-center">
      <div className="bg-white card w-full max-w-md p-8 shadow-lg">
        <h2 className="text-2xl font-bold text-green-700 text-center mb-6">Daftar Akun Tenant</h2>
        <form className="space-y-4">
          <div className="input-field" />
          <div className="input-field" />
          <div className="input-field" />
          <button type="submit" className="btn-primary w-full">
            Daftar Tenant
          </button>
        </form>
        <p className="text-center text-brand-small mt-4">
          Sudah punya akun? <a href="/login" className="text-green-700 font-medium">
            Masuk
          </a>
        </p>
      </div>
    </div>
  );
}

export default RegisterTenantPage;