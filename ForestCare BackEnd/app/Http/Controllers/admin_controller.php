<?php

namespace App\Http\Controllers;

use App\Models\admin_model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class admin_controller extends Controller
{
    // Method untuk menghapus data admin
    public function delete($id)
    {
        $user = admin_model::find($id);

        if (!$user) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        $user->delete();

        return response()->json(['message' => 'Admin berhasil dihapus!'], 200);
    }

    // Method untuk memperbarui data admin
    public function update(Request $request, $id)
    {
        $request->validate([
            'email' => 'sometimes|email|max:255',
            'username' => 'sometimes|string|max:255',
            'password' => 'sometimes|string|min:8'
        ]);

        $user = admin_model::find($id);

        if (!$user) {
            return response()->json(['message' => 'Data admin tidak ditemukan'], 404);
        }

        $data = $request->only(['email', 'username']);

        // Hash password jika diberikan
        if ($request->has('password')) {
            $data['password'] = Hash::make($request->input('password'));
        }

        $user->update($data);

        return response()->json(['message' => 'Data admin berhasil diperbarui!', 'data' => $user], 200);
    }

    // Method untuk mendapatkan semua data admin
    public function index()
    {
        $users = admin_model::all();

        return response()->json(['data' => $users], 200);
    }

    // Method untuk mendapatkan data admin berdasarkan ID
    public function show($id)
    {
        $user = admin_model::find($id);

        if (!$user) {
            return response()->json(['message' => 'Admin not found'], 404);
        }

        return response()->json(['data' => $user], 200);
    }

    // Method untuk membuat data admin baru
    public function create(Request $request)
    {
        $request->validate([
            'email' => 'required|email|max:255|unique:admin_tabel,email',
            'username' => 'required|string|max:255',
            'password' => 'required|string|min:8'
        ]);

        $data = $request->only(['email', 'username']);
        $data['password'] = Hash::make($request->input('password')); // Hash password

        $user = admin_model::create($data);

        return response()->json(['message' => 'Admin berhasil dibuat!', 'data' => $user], 201);
    }
}
