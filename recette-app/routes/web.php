<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RecipeController;

Route::get('/', function () {
    return view('welcome');
});

// Route::get('/recipes', [RecipeController::class, 'index'])->name('recipes.index');
// Route::get('/recipes/{id}', [RecipeController::class, 'show'])->name('recipes.show');
//use resource instead

//Route::resource('recipes', RecipeController::class);
Route::resource('recipes', RecipeController::class)->only(['index', 'show']);

Route::middleware(['auth'])->group(function () {
    Route::resource('recipes', RecipeController::class)->only(['create', 'store', 'edit', 'update', 'destroy']);
});


require __DIR__.'/auth.php';