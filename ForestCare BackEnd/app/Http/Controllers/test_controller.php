<?php

namespace App\Http\Controllers;

use App\Models\test_model;
use Illuminate\Http\Request;

class test_controller extends Controller
{
    public function delete($id)
    {
        // Cari post berdasarkan ID
        $test = test_model::find($id);

        // Jika post tidak ditemukan, kembalikan respons error
        if (!$test) {
            return response()->json(['message' => 'Admin not found'], 404);
        }
        // Hapus data post
        $test->delete(); 

        // Kembalikan respons JSON yang menunjukkan sukses
        return response()->json(['message' => 'Admin berhasil dihapus!'], 200);
    }
    public function update(Request $request, $id)
    {
        // Validasi data yang dikirimkan
        $request->validate([
            'nama' => 'required'
        ]);

        // Cari post berdasarkan ID
        $post = test_model::find($id);
        
        // Jika post tidak ditemukan, kembalikan respons error
        if (!$post) {
            return response()->json(['message' => 'Nama tidak dietmukan'], 404);
        }
        
        // Update data post dengan data yang dikirim
        $post->update($request->only(['nama']));

        // Kembalikan respons JSON yang menunjukkan sukses
        return response()->json(['message' => 'Nama berhasil diperbarui!', 'data' => $post], 200);
    }
    public function index()
    {
        $user = test_model::all();

        return response()->json(['data' => $user], 200);
    }

    public function show($id)
    {
        // Cari data berdasarkan custom_id
        $user = test_model::find($id);
        // Jika data tidak ditemukan, kembalikan respons error
        if (!$user) {
        return response()->json(['message' => 'User not found'], 404);
        }
        // Kembalikan data dalam format JSON
        return response()->json(['data' => $user], 200);
    }
    public function create(Request $request)
    {
        $request->validate([
            'nama' => 'required',

            ]);
            // Create the post without needing custom_id from the request (auto -incremented)
            $post = test_model::create([
            'nama' => $request->input('nama')
            ]);
            return response()->json(['message' => 'Post berhasil dibuat!', 'data' => $post], 201);
    }
}
