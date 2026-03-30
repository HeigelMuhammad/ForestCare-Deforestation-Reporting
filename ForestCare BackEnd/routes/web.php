<?php

use App\Http\Controllers\admin_controller;
use App\Http\Controllers\auth_controller;
use App\Http\Controllers\test_controller;
use App\Http\Controllers\user_controller;
use App\Http\Controllers\pelaporan_controller;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController; // panggil controllernya bagian auth
use App\Http\Controllers\tambah_polhut_controller;
use App\Http\Controllers\PelaporanController;

Route::get('/', function () {
    return view('welcome');
});
/*
Route::get('/pelaporan', [PelaporanController::class, 'index']);
    Route::post('/pelaporan', [PelaporanController::class, 'store']);
    Route::get('/pelaporan/{id}', [PelaporanController::class, 'show']);
    Route::get('/pelaporan/user/{userId}', [PelaporanController::class, 'getByUserId']);
    Route::put('/pelaporan/{id}', [PelaporanController::class, 'update']);
    Route::delete('/pelaporan/{id}', [PelaporanController::class, 'destroy']);
*/
Route::post('/api/user', [user_controller::class, 'create'])->name('user.create');
Route::post('/api/admin', [admin_controller::class, 'create'])->name('admin.create');
Route::post('/api/test', [test_controller::class, 'create'])->name('test.create');

// Route untuk mendapatkan semua post
Route::get('/api/user', [user_controller::class, 'index'])->name('user.index');
Route::get('/api/admin', [admin_controller::class, 'index'])->name('user.index');
Route::get('/api/test', [test_controller::class, 'index'])->name('user.index');

// Route untuk mendapatkan satu post berdasarkan ID
Route::get('/api/user/{id}', [user_controller::class, 'show'])->name('user.show');
Route::get('/api/admin/{id}', [admin_controller::class, 'show'])->name('admin.show');
Route::get('/api/test/{id}', [test_controller::class, 'show'])->name('test.show');

// Route untuk update post berdasarkan ID
Route::put('/api/user/update/{id}', [user_controller::class, 'update'])->name('user.update');
Route::put('/api/admin/update/{id}', [admin_controller::class, 'update'])->name('admin.update');
Route::put('/api/test/update/{id}', [test_controller::class, 'update'])->name('test.update');

// Route untuk delete post berdasarkan ID
Route::delete('/api/user/delete/{id}', [user_controller::class, 'delete'])->name('user.delete');
Route::delete('/api/admin/delete/{id}', [admin_controller::class, 'delete'])->name('admin.delete');
Route::delete('/api/test/delete/{id}', [test_controller::class, 'delete'])->name('test.delete');

//auth
Route::post('/auth/register', [auth_controller::class, 'register'])->name('register');
Route::post('/auth/login', [auth_controller::class, 'login'])->name('login');
Route::post('/auth/logout', [auth_controller::class, 'logout'])->middleware('auth:sanctum')->name('logout');

//Pelaporan
Route::post('/api/pelaporan/create', [pelaporan_controller::class, 'create'])->name('pelaporan.create');
Route::get('/api/pelaporan/read', [pelaporan_controller::class, 'index'])->name('pelaporan.index');
Route::get('/api/pelaporan/read/{id}', [pelaporan_controller::class, 'show'])->name('pelaporan.read');
Route::put('/api/pelaporan/update/{id}', [pelaporan_controller::class, 'update'])->name('pelaporan.update');
Route::delete('/api/pelaporan/delete/{id}', [pelaporan_controller::class, 'delete'])->name('pelaporan.delete');

//polisi hutan
Route::post('/api/polhut/create', [tambah_polhut_controller::class, 'create'])->name('polhut.create');
Route::get('/api/polhut/read', [tambah_polhut_controller::class, 'index'])->name('polhut.read');
Route::get('/api/polhut/read/{id}', [tambah_polhut_controller::class, 'show'])->name('polhut.read');
Route::put('/api/polhut/update/{id}', [tambah_polhut_controller::class, 'update'])->name('polhut.update');
Route::delete('/api/polhut/delete/{id}', [tambah_polhut_controller::class, 'delete'])->name('polhut.delete');
Route::post('/api/polhut/update/{nip}', [tambah_polhut_controller::class, 'update']);

