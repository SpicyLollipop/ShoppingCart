<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\CartController;

// Public routes
Route::apiResource('products', ProductController::class);

// Cart routes
Route::post('/cart/validate', [CartController::class, 'validateCart']);

// Order routes
Route::apiResource('orders', OrderController::class);

// Protected routes (optional for now)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
