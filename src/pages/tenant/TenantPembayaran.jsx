function TenantPembayaran() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Pembayaran Online</h1>
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">Pilih Tagihan</h2>
          {/* Simulasi pembayaran online akan ditampilkan di sini */}
          <p className="text-gray-600 text-sm">Pilih tagihan yang ingin dibayarkan.</p>
        </div>
      </div>
    </div>
  );
}

export default TenantPembayaran;