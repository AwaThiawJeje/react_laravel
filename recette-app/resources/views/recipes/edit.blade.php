@extends('layouts.main')

@section('title', 'Modifier la recette')

@section('content')
    <h1>Modifier la recette {{$recipe->id}}</h1>

    <!-- Affichage des erreur -->
    @if($errors->any())
        <div class="alert alert-danger">
            <ul>
                @foreach($errors->all() as $error)
                <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('recipes.update', $recipe->id) }}" method="POST" enctype="multipart/form-data">
        @csrf 
        @method('PUT')

        <div class='mb-3'>
            <label for="title" class="form-label" >Titre</label>
            <input type="text" id="title" name="title" class="form-control" value="{{$recipe->title}}" > 
        </div>
        <div class='mb-3'>
            <label for="description" class="form-label" >Description</label>
            <textarea type="text" id="description" name="description" class="form-control" required>{{ $recipe->description }}</textarea>
        </div>
        <div class='mb-3'>
            <label for="ingredients" class="form-label" >Ingredients</label>
            <textarea type="text" id="ingredients" name="ingredients" class="form-control" required>{{ $recipe->ingredients }}</textarea>
        </div>
        <div class='mb-3'>
            <label for="steps" class="form-label" >Etapes</label>
            <textarea type="text" id="steps" name="steps" class="form-control" required>{{ $recipe->steps }}</textarea>
        </div>
         <div class='mb-3'>
            <label for="image" class="form-label" >Image</label>
            <input type="file" id="image" name="image" class="form-control"> 
        </div>
        <div class='mb-3'>
            <button type="submit" class="btn btn-success" >Modifier</button>
            <a href="{{ route('recipes.show', $recipe->id) }}" class="btn btn-secondary">Annuler</a>
        </div>
    </form>
@endsection