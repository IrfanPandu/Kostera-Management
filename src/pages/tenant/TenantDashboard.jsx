function TenantDashboard() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard Penghuni</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Informasi Kamar</h3>
            <p className="text-2xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Total Tagihan</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Status Pembayaran</h3>
            <p className="text-2xl font-bold">—</p>
          </div>
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium">Sisa Tagihan</h3>
            <p className="text-3xl font-bold">—</p>
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Selamat Datang</h3>
          <p className="text-gray-600">Portal Penghuni Kostera - Lihat tagihan dan lakukan pembayaran.</p>
        </div>
      </div>
    </div>
  );
}

export default TenantDashboard;