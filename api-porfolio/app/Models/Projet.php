<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Projet extends Model
{
    protected $fillable = [
        'titre',
        'description',
        'lien',
        'technologies',
    ];
    // converti json en tab php automatiquement
    protected $casts = [
        'technologies' => 'array',
    ];
}
