<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\JobsController;
use App\Http\Controllers\SubmitController;

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::get('/jobs', [JobsController::class, 'index']);
Route::get('/jobs/{id}', [JobsController::class, 'show']);
Route::post('/apply/{jobId}', [SubmitController::class, 'apply']);

Route::post('/contact', [JobsController::class, 'contact']);

Route::get('/contact', [JobsController::class, 'showContact']);

Route::delete('/delete/{id}', [JobsController::class, 'delete']);
Route::post('/add', [JobsController::class, 'add']);

Route::put('/edit/{id}', [JobsController::class, 'edit']);

Route::get('/submits', [SubmitController::class, 'index']);
