<?php
// obtenue ave php artisan make:factory RecipeFactory
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Recipe>
 */
class RecipeFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->words(3, true), // gerere un titre aleatoire de 3 mots ?
            // 'description' => $this->faker->sentences(), // genenre une phrase aleatoire
            'description' => $this->faker->paragraph(), // genenre un paragraph aleatoire
            'ingredients' => $this->faker->paragraph(2), // genere une liste d'ingredient
            'steps' => $this->faker->paragraph(3), // genere une liste d'etape fictives
        ];
    }
} // ensuite creer seeders : Les seeders permettent de remplir automatiquement la base de données avec des données générées par les factories.
