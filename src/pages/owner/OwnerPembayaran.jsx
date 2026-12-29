function OwnerPembayaran() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Pembayaran & Tagihan</h1>
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">Daftar Transaksi</h2>
          {/* Daftar pembayaran akan ditampilkan di sini */}
          <p className="text-gray-600 text-sm">Data transaksi akan ditampilkan setelah registrasi.</p>
        </div>
      </div>
    </div>
  );
}

export default OwnerPembayaran;