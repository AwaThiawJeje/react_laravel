@extends('layouts.main')

@section('title', 'Liste des recettes')

@section('content')
    <h1 class="mb-4">Liste des recettes</h1>
    @if(session('success'))
        <div class="alert alert-success">
            {{session('success')}}
        </div>
    @endif

    @auth
        <a  class="btn btn-primary mb-3" href="{{ route('recipes.create') }}">Ajouter une nouvelle recette</a>
    @endauth

    @if ($recipes->isEmpty())
        <p>Aucune recette disponible</p>
    @else
        <ul class="list-group">
        @foreach($recipes as $recipe)
            <li class="list-group-item">
                @if ($recipe->image)
                    <img src="{{ asset('storage/' . $recipe->image) }}" alt="{{ $recipe->title }}"
                        class="me-3" style="witdtd: 50px; height: 50px; objec-fit:cover;">
                @endif
                <a href="{{ route('recipes.show', $recipe->id) }}">{{ $recipe->title }}</a>
            </li>
        @endforeach
        </ul>

        <!-- afficher la pagination -->
        <a href="{{ $recipes->previousPageUrl() ?? '#' }}" class="btn btn-secondary mx-1 {{ $recipes->onFirstPage() ? 'disabled' : '' }}">Précédent</a>
        <a href="{{ $recipes->nextPageUrl() ?? '#' }}" class="btn btn-secondary mx-1 {{ !$recipes->hasMorePages() ? 'disabled' : '' }}">Suivant</a>
               
        <!-- <div class="d-flex justify-content-center mt-4">
            {{ $recipes->links() }}
        </div> -->
    @endif
    @if (request('search') && request('search') != '')
        <a href="{{ route('recipes.index') }}" class="btn btn-info" mb-3>Retour a la liste</a>
    @endif
@endsection