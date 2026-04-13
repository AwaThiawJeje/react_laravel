<?php
use App\Http\Controllers\ProjetController;
use Illuminate\Support\Facades\Route;

Route::apiResource('projets', ProjetController::class);
