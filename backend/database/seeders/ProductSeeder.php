<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Galaxy Buds3 Pro',
                'description' => 'Premium true wireless earbuds with active noise cancellation, 360 audio, and long battery life.',
                'price' => 249.99,
                'image' => 'images/galaxyBuds3Pro.jpeg',
                'stock' => 50
            ],
            [
                'name' => 'Galaxy Watch 8',
                'description' => 'Advanced smartwatch with health monitoring, fitness tracking, and seamless connectivity.',
                'price' => 399.99,
                'image' => 'images/galaxyWatch8.jpeg',
                'stock' => 30
            ],
            [
                'name' => 'Razer Blackshark V2 Pro',
                'description' => 'Wireless gaming headset with THX Spatial Audio and HyperSpeed wireless technology.',
                'price' => 179.99,
                'image' => 'images/razerBlacksharkV2Pro.jpeg',
                'stock' => 45
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
