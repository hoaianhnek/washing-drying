<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ServiceCategorySeeder extends Seeder
{
    /**
     * Run the database seeds. php artisan migrate:fresh --seed
     */
    public function run(): void
    {
        DB::table('service_categories')->insert([
            [
                'name' => 'Giặt + Sấy',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Giặt',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Sấy',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Hấp',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Tẩy',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Ủi',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
