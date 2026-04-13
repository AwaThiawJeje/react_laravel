<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Application de recettes')</title>
    <!-- Lien Bootstrap -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container">
            <a class="navbar-brand" href="{{ route('recipes.index') }}">Recettes</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <form action="{{ route('recipes.index') }}" class="d-flex ms-auto" method="GET">
                    <input type="search" class="form-control me-2" name="search" placeholder="Rechercher ..." value="{{ request('search') }}">
                    <button class="btn btn-outline-success" type="submit">Rechercher</button>
                </form>

                @guest
                    <a href="{{ route('login') }}" class="btn btn-primary">Se connecter</a>
                @endguest

                @auth 
                    <form action="route('logout')">
                        @csrf
                        <button type="submit" class="btn btn-danger">Deconnexion</button>
                    </form>
                @endauth
            </div>
        </div>
    </nav>

    <div class="container">
        @yield('content')
    </div>

        <!-- Script Bootstrap -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    </nav>
</body>
</html>