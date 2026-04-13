<?php

namespace App\Http\Controllers;

use App\Models\Projet;
use Illuminate\Http\Request;

class ProjetController extends Controller
{
   
    public function index()
    {
        return response()->json(
            Projet::all()
        );

        // $projets = Projet::all();
        // return view('projet.index', compact('projets'));
    }

    public function create()
    {
        // return view('projets.create');
    }

    public function store(Request $request)
    {
        $projet = Projet::create($request->validate([
            'titre' => 'required|string',
            'description' => 'required|string',
            'lien' => 'nullable|url',
            'technologies' => 'required|array',
        ]));

        return response->json($projet, 201);
        
        // $request->validate([
        //     'titre' => 'required|string',
        //     'description' => 'required|string',
        //     'lien' => 'nullable|url',
        //     'technologies' => 'required|array',
        // ]);
        // Projet::create($request->all());
        // return redirect()->route('projets.index')->with('succes', 'Projet cree avec succes');
    }

    public function show(Projet $projet)
    {
        return response()->json($projet);
        // return view('projets.show', compact('projet'));
    }

    public function edit(Projet $projet)
    {
        // return view('projets.edit', compact(projet));
    }

    public function update(Request $request, Projet $projet)
    {
        $projet->update($request->validate([
            'titre' => 'required|string',
            'description' => 'required|string',
            'lien' => 'nullable|url',
            'technologies' => 'required|array',
        ]));

        return response->json($projet);

        // $request->validate([
        //     'titre' => 'required|string',
        //     'description' => 'required|string',
        //     'lien' => 'nullable|url',
        //     'technologies' => 'required|array',
        // ]);
        // $projet->update($request->all());
        // return redirect()->route('projets.index')->with('succes', 'Projet modifie avec succes');
    }

    public function destroy(Projet $projet)
    {
        $projet->delete();

        return response()->json(null, 204);

        // return redirect()->route('projets.index')->with('succes', 'Projet supprime avec succes');
    }
}
