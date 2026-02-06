export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Bar */}
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">My Drive</h1>
        <button className="bg-red-500 text-white px-4 py-1 rounded">
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + New Folder
        </button>

        <div className="mt-6 grid grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded shadow text-center">
            📁 Documents
          </div>
          <div className="bg-white p-4 rounded shadow text-center">
            📄 demo.pdf
          </div>
        </div>
      </div>
    </div>
  );
}
