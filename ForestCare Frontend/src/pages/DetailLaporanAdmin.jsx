import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/Footer";
import axios from "axios";

function EditLaporan() {
  const { id } = useParams(); // ID laporan dari URL
  const navigate = useNavigate();
  const [laporan, setLaporan] = useState(null); // Data laporan
  const [status, setStatus] = useState(""); // Status laporan
  const [polisiHutan, setPolisiHutan] = useState([]); // Data polisi hutan dari database
  const [selectedPolisiHutan, setSelectedPolisiHutan] = useState(""); // NIP polisi hutan yang dipilih
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    const fetchLaporan = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/pelaporan/update/${id}`);
        setLaporan(response.data.data);
        setStatus(response.data.data.status);
        setSelectedPolisiHutan(response.data.data.polisi_hutan_id || "");
        setLoading(false);
      } catch (error) {
        console.error("Error fetching laporan data:", error);
        setLoading(false);
      }
    };

    const fetchPolisiHutan = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/pelaporan/read/${id}`);
        setPolisiHutan(response.data.data);
      } catch (error) {
        console.error("Error fetching polisi hutan data:", error);
      }
    };

    fetchLaporan();
    fetchPolisiHutan();
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!status) {
      setErrorMessage("Status laporan wajib diisi.");
      return;
    }

    try {
      await axios.put(
        `http://127.0.0.1:8000/api/pelaporan/update/${id}`,
        {
          status,
          polisi_hutan_id: selectedPolisiHutan,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("Laporan berhasil diperbarui!");
      navigate("/AdminDashboard");
    } catch (error) {
      console.error("Error updating laporan:", error);
      setErrorMessage("Gagal memperbarui laporan. Silakan coba lagi.");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!laporan) {
    return <div>Error: Data laporan tidak ditemukan</div>;
  }

  return (
    <div>
      <AdminNavbar />
      <div className="min-h-screen bg-[#FFF6E4] font-poppins flex justify-center items-center mt-10">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-3xl p-8 flex flex-col justify-center mt-28 mb-28">
          <h2 className="text-3xl font-bold mb-6 text-center">Edit Laporan #{id}</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Data Laporan */}
            <div>
              <h3 className="text-lg font-bold mb-2">Detail Laporan</h3>
              <p>
                <strong>Jenis Aktivitas:</strong> {laporan.jenis_aktivitas}
              </p>
              <p>
                <strong>No. Telepon:</strong> {laporan.nomor_telepon}
              </p>
              <p>
                <strong>Lokasi:</strong> {`${laporan.kelurahan}, ${laporan.kecamatan}, ${laporan.kabupaten}, ${laporan.provinsi}`}
              </p>
              <p>
                <strong>Tanggal Kejadian:</strong> {laporan.tanggal_kejadian}
              </p>
              <p>
                <strong>Deskripsi:</strong> {laporan.deskripsi}
              </p>
              <div>
                <strong>Foto Bukti:</strong>
                <img
                  src={`http://127.0.0.1:8000/storage/pelaporan_files/${laporan.file_path}`}
                  alt="Foto Bukti"
                  className="mt-2 rounded-lg w-full max-w-xs"
                />
              </div>
            </div>

            {/* Edit Status Laporan */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Status Laporan
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#A1A890]"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Tambah Polisi Hutan */}
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">
                Polisi Hutan yang Menangani
              </label>
              <select
                value={selectedPolisiHutan}
                onChange={(e) => setSelectedPolisiHutan(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#A1A890]"
              >
                <option value="">Pilih Polisi Hutan</option>
                {polisiHutan.map((polhut) => (
                  <option key={polhut.id} value={polhut.id}>
                    {polhut.nama} ({polhut.nip})
                  </option>
                ))}
              </select>
            </div>

            {errorMessage && (
              <p className="text-red-500 text-sm">{errorMessage}</p>
            )}

            {/* Tombol Simpan */}
            <button
              type="submit"
              className="w-full bg-[#F79E1B] text-white py-3 rounded-full hover:bg-orange-600 transition duration-300"
            >
              Simpan Perubahan
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default EditLaporan;
