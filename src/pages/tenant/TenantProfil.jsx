function TenantProfil() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Profil Saya</h1>
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">Informasi Pribadi</h2>
          {/* Profil pribadi akan ditampilkan di sini */}
          <p className="text-gray-600 text-sm">Data profil pribadi akan ditampilkan di sini.</p>
        </div>
      </div>
    </div>
  );
}

export default TenantProfil;