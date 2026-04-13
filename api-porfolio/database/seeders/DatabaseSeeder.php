<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Projet;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        Projet::create([
            'titre'        => 'Météo App',
            'description'  => 'Météo en temps réel',
            'lien'         => 'https://github.com',
            'technologies' => ['React', 'API'],
        ]);

        Projet::create([
            'titre' =>'Todo App',
            'description' =>'Gestion des taches',
            'lien' =>'https://github.com',
            'technologies' => ['React', 'CSS'],
        ]);
    }
}
