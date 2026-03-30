<?php

namespace App\Http\Controllers;

use App\Models\user_model;
use Illuminate\Http\Request;


class user_controller extends Controller
{
    public function delete($id)
    {
        // Cari post berdasarkan ID
        $user = user_model::find($id);

        // Jika post tidak ditemukan, kembalikan respons error
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }
        // Hapus data post
        $user->delete();

        // Kembalikan respons JSON yang menunjukkan sukses
        return response()->json(['message' => 'User berhasil dihapus!'], 200);
    }
    public function update(Request $request, $id)
    {
        // Validasi data yang dikirimkan
        $request->validate([
            'email' => 'sometimes|email|max:255',
            'username' => 'sometimes',
            'password' => 'required|string|max:8'
        ]);

        // Cari post berdasarkan ID
        $user = user_model::find($id);

        // Jika post tidak ditemukan, kembalikan respons error
        if (!$user) {
            return response()->json(['message' => 'Data user tidak dietmukan'], 404);
        }

        // Update data post dengan data yang dikirim
        $user->update($request->only(['email', 'username', 'passowrd']));

        // Kembalikan respons JSON yang menunjukkan sukses
        return response()->json(['message' => 'Data user berhasil diperbarui!', 'data' => $user], 200);
    }
    public function index()
    {
        $user = user_model::all();

        return response()->json(['data' => $user], 200);
    }

    public function show($id)
    {
        // Cari data berdasarkan custom_id
        $user = user_model::find($id);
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
            'email' => 'required|email|max:255',
            'username' => 'required',
            'password' => 'required|string|max:8',

        ]);
        // Create the post without needing custom_id from the request (auto -incremented)
        $post = user_model::create([
            'email' => $request->input('email'),
            'username' => $request->input('username'),
            'password' => $request->input('password')
        ]);
        return response()->json(['message' => 'Post berhasil dibuat!', 'data' => $post], 201);
    }
}
