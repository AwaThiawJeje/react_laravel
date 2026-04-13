@extends('layouts.main')

@section('title', $recipe->title)

@section('content')
    @if(session('success'))
        <div class="alert alert-success">
            {{session('success')}}
        </div>
    @endif

    @if ($recipe->image)
        <img src="{{ asset('storage/' . $recipe->image) }}" alt="{{ $recipe->title }}" 
            style="max-width: 100%; height: auto;" class="img-fluid mb-3">
    @endif
    <h1>{{$recipe->title}}</h1>
    <p><strong>Description : </strong>{{$recipe->description}}</p>
    <p><strong>Ingredients : </strong></p>
    <p>{{$recipe->ingredients}}</p>
    <p><strong>Etapes : </strong></p>
    <p>{{$recipe->steps}}</p>

    @auth
    <a href="{{route('recipes.edit', $recipe->id)}}" class="btn btn-warning">Modifier</a>

    <form action="{{route('recipes.destroy',$recipe->id)}}" method="post" class='d-inline'>
        @csrf
        @method('DELETE')
        <button type='submit' class='btn btn-danger'>Supprimer</button>
    </form>
    @endauth
    <a href="{{route('recipes.index')}}" class="btn btn-secondary">Retour a la liste</a>
@endsection