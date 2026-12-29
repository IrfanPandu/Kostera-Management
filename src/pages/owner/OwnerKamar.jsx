function OwnerKamar() {
  return (
    <div className="bg-green-50 text-gray-900 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Kelola Kamar</h1>
        <div className="card mb-6">
          <h2 className="text-xl font-bold mb-4">Tambah Kamar Baru</h2>
          {/* Form tambah kamar akan ditambahkan di tahap berikutnya */}
          <p className="text-gray-600 text-sm">Formulir pengelolaan kamar akan tersedia segera.</p>
        </div>
        <p className="text-gray-600 text-sm">Status kamar: Available | Occupied | Maintenance</p>
      </div>
    </div>
  );
}

export default OwnerKamar;