<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function home(){
        return view('index');
    }
    public function portfolio(){
        return view('portfolio');
    }
    public function service(){
        return view('service');
    }
    public function register(){
        return view('register');
    }
    public function login(){
        return view('login');
    }
}
