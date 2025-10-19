<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Validate cart items (check stock availability).
     */
    public function validateCart(Request $request)
    {
        $validated = $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1'
        ]);

        $unavailableItems = [];
        $totalAmount = 0;

        foreach ($validated['items'] as $item) {
            $product = Product::find($item['product_id']);
            
            if (!$product) {
                $unavailableItems[] = [
                    'product_id' => $item['product_id'],
                    'message' => 'Product not found'
                ];
                continue;
            }

            if ($product->stock < $item['quantity']) {
                $unavailableItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'requested' => $item['quantity'],
                    'available' => $product->stock,
                    'message' => 'Insufficient stock'
                ];
            } else {
                $totalAmount += $product->price * $item['quantity'];
            }
        }

        return response()->json([
            'valid' => empty($unavailableItems),
            'unavailable_items' => $unavailableItems,
            'total_amount' => $totalAmount
        ]);
    }
}
