<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
    {
        return response()->json([
            [
                'id' => 1,
                'name' => 'Luxe Timepiece',
                'description' => 'A masterpiece of engineering and style, featuring Swiss movement and sapphire glass.',
                'price' => '$2,499',
                'image' => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'
            ],
            [
                'id' => 2,
                'name' => 'Nebula Headphones',
                'description' => 'Immerse yourself in pure sound with active noise cancellation and 40-hour battery life.',
                'price' => '$349',
                'image' => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'
            ],
            [
                'id' => 3,
                'name' => 'Quantum Drone',
                'description' => 'Capture stunning 8K footage with 45 minutes of flight time and advanced obstacle avoidance.',
                'price' => '$1,899',
                'image' => 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&q=80&w=800'
            ],
            [
                'id' => 4,
                'name' => 'Aether VR Pro',
                'description' => 'Next-generation virtual reality with 12K resolution and haptic feedback suit integration.',
                'price' => '$1,299',
                'image' => 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&q=80&w=800'
            ]
        ]);
    }
}
