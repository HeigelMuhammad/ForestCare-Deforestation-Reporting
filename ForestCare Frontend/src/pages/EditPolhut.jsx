import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Untuk mendapatkan parameter URL
import axios from "axios";
import AdminNavbar from "../components/AdminNavbar";
import Footer from "../components/Footer";

function EditPolhut() {
  const { nip } = useParams(); // Mengambil parameter `nip` dari URL
  const [nama, setNama] = useState("");
  const [foto, setFoto] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch data existing untuk mengisi form
    const fetchPolhut = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/polhut/read/${nip}`);
        const { nama } = response.data.data;
        setNama(nama);
      } catch {
        alert("Data tidak ditemukan.");
        navigate("/Tabel-Polisi-Hutan");
      }
    };
    fetchPolhut();
  }, [nip, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!nama) {
      setErrorMessage("Nama wajib diisi.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("nama", nama);
      if (foto) {
        formData.append("foto", foto);
      }

      await axios.post(`http://127.0.0.1:8000/api/polhut/update/${nip}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Data polisi hutan berhasil diperbarui!");
      navigate("/Tabel-Polisi-Hutan");
    } catch {
      setErrorMessage("Gagal memperbarui data. Silakan coba lagi.");
    }
  };

  return (
    <div>
      <AdminNavbar />
      <div className="min-h-screen bg-[#FFF6E4] font-poppins flex justify-center items-center mt-10">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-3xl p-8 flex flex-col justify-center mt-28 mb-28">
          <h2 className="text-3xl font-bold mb-6 text-center">Edit Data Polisi Hutan</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">Nama</label>
              <input
                type="text"
                name="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#A1A890]"
                placeholder="Masukkan Nama"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 text-sm font-semibold mb-2">Foto</label>
              <input
                type="file"
                name="foto"
                onChange={(e) => setFoto(e.target.files[0])}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-[#A1A890]"
              />
            </div>

            {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

            <button
              type="submit"
              className="w-full bg-[#F79E1B] text-white py-3 rounded-full hover:bg-orange-600 transition duration-300"
            >
              Simpan Data
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default EditPolhut;
