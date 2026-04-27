<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\DashboardController;


Route::get('/', [HomeController::class, 'home'])->name('home');
Route::get('/service', [HomeController::class, 'service'])->name('service');
Route::get('/portfolio', [HomeController::class, 'portfolio'])->name('portfolio');
Route::get('/signup', [HomeController::class, 'register'])->name('register');
Route::post('/signup/submit', [HomeController::class, 'register_submit'])->name('register_submit');
Route::get('/login', [HomeController::class, 'login'])->name('login');
Route::post('/login/submit', [HomeController::class, 'login_submit'])->name('login_submit');

Route::get('/dashboard', [DashboardController::class, 'dashboard'])->name('dashboard');
Route::get('/dashboard/users', [DashboardController::class, 'users'])->name('users');