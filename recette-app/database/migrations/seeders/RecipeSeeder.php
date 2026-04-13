<?php
// obtenue avec php artisan make:seeder RecipeSeeder
namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Recipe;

class RecipeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Recipe::factory(100)->create(); // genere 10 recettes fictives
    }
} //Ajoutez ce seeder au fichier DatabaseSeeder.php pour qu’il soit exécuté avec les autres seeders 
