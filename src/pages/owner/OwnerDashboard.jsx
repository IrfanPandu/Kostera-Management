function OwnerDashboard() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard Owner</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Total Kamar</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Kamar Terisi</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Kamar Tersedia</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Total Penghuni Aktif</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Ringkasan Owner</h3>
          <p className="text-gray-600">Selamat datang di portal Owner Kostera. Kelola kamar, penghuni, dan keuangan kos Anda.</p>
        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;