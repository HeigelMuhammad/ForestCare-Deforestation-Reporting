"use client";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import AdminNavbar from "../components/AdminNavbar";
import axios from "axios";

export function AdminDashboard() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modal states
  const [selectedItem, setSelectedItem] = useState(null); // Data for selected item
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  const [statusUpdate, setStatusUpdate] = useState(""); // State for status update

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/pelaporan/read");
        setItems(response.data.data);
      } catch {
        setError("Failed to load items");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  const handleDetail = (id) => {
    const item = items.find((item) => item.id === id);
    setSelectedItem(item); // Set selected item data
    setIsModalOpen(true); // Open detail modal
  };

  const handleCloseModal = () => {
    setSelectedItem(null); // Clear selected item
    setIsModalOpen(false); // Close modal
  };

  const handleUpdateStatus = (id) => {
    const item = items.find((item) => item.id === id);
    setSelectedItem(item); // Set selected item data
    setStatusUpdate(item.status); // Populate status for update
    setIsUpdateModalOpen(true); // Open update modal
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/pelaporan/delete/${id}`);
        setItems(items.filter((item) => item.id !== id));
        alert("Item deleted successfully.");
      } catch {
        alert("Failed to delete item.");
      }
    }
  };

  const handleSaveStatus = async () => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/pelaporan/update/${selectedItem.id}`, {
        status: statusUpdate,
      });
      setItems(
        items.map((item) =>
          item.id === selectedItem.id ? { ...item, status: statusUpdate } : item
        )
      );
      setIsUpdateModalOpen(false);
      alert("Status updated successfully.");
    } catch {
      alert("Failed to update status.");
    }
  };

  const handleCloseUpdateModal = () => {
    setSelectedItem(null); // Clear selected item
    setStatusUpdate(""); // Clear status update state
    setIsUpdateModalOpen(false); // Close modal
  };

  const totalPages = Math.ceil(items.length / rowsPerPage);
  const displayedData = items.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <div className="w-full overflow-x-auto bg-[#FFF6E4] font-poppins min-h-screen">
        <AdminNavbar />
        <main className="flex flex-col items-center mt-40">
          <div className="relative overflow-x-auto shadow-md sm:rounded-lg w-11/12">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-white uppercase bg-gray-900">
                <tr>
                  <th className="px-6 py-3">Jenis Aktivitas</th>
                  <th className="px-6 py-3">Lokasi</th>
                  <th className="px-6 py-3">Tanggal</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {displayedData.map((item) => (
                  <tr key={item.id} className="odd:bg-white even:bg-gray-50 border-b">
                    <td className="px-6 py-4 font-medium text-gray-900">{item.jenis_aktivitas}</td>
                    <td className="px-6 py-4">{item.kecamatan}</td>
                    <td className="px-6 py-4">{item.tanggal_kejadian}</td>
                    <td className="px-6 py-4">{item.status}</td>
                    <td className="px-6 py-4 gap-1 flex">
                      <button
                        onClick={() => handleDetail(item.id)}
                        className="py-2 px-4 bg-orange text-white rounded-full hover:bg-orange-600"
                      >
                        Detail
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(item.id)}
                        className="py-2 px-4 bg-blue-600 text-white rounded-full hover:bg-blue-700"
                      >
                        Update Status
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="py-2 px-4 bg-red-600 text-white rounded-full hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <Footer />

      {/* Detail Modal */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-1/2">
            <h2 className="text-xl font-bold mb-4">{selectedItem.jenis_aktivitas}</h2>
            <img
              src={`http://127.0.0.1:8000/storage/${selectedItem.file_path}`}
              alt="Gambar Laporan"
              className="w-full h-64 object-cover mb-4"
            />
            <p><strong>Nomor Telepon:</strong> {selectedItem.nomor_telepon}</p>
            <p><strong>Provinsi:</strong> {selectedItem.provinsi}</p>
            <p><strong>Kabupaten:</strong> {selectedItem.kabupaten}</p>
            <p><strong>Kecamatan:</strong> {selectedItem.kecamatan}</p>
            <p><strong>Kelurahan:</strong> {selectedItem.kelurahan}</p>
            <p><strong>Tanggal Kejadian:</strong> {selectedItem.tanggal_kejadian}</p>
            <p><strong>Deskripsi:</strong> {selectedItem.deskripsi}</p>
            <p><strong>Status:</strong> {selectedItem.status}</p>
            <button
              onClick={handleCloseModal}
              className="mt-4 py-2 px-4 bg-red-600 text-white rounded-full hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {isUpdateModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-1/2">
            <h2 className="text-xl font-bold mb-4">Update Status</h2>
            <label className="block mb-4">
              <span className="text-gray-700">Status:</span>
              <input
                type="text"
                value={statusUpdate}
                onChange={(e) => setStatusUpdate(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:ring focus:ring-opacity-50"
              />
            </label>
            <button
              onClick={handleSaveStatus}
              className="mr-4 py-2 px-4 bg-blue-600 text-white rounded-full hover:bg-blue-700"
            >
              Save
            </button>
            <button
              onClick={handleCloseUpdateModal}
              className="py-2 px-4 bg-gray-600 text-white rounded-full hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
