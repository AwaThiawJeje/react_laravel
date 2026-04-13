import { useState, useEffect } from 'react'

const API = 'http://localhost:8000/api/projets'

export function useProjets () {
    const [projets, setProjets] = useState([])
    const [loading, setLoading] = useState(true)
    const [erreur, setErreur] = useState(null)

    const charger = async () => {
        try{
            setLoading(true)
            const res = await fetch(API)
            const data = await res.json()
            setProjets(data)
        } catch (e) {
            setErreur('Impossible de charger les projets')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { charger() }, [])
    /*
    Résumé en une phrase : useEffect(() => { charger() }, []) signifie 
    "juste après le premier affichage du composant, appelle charger(), 
    et ne le refais plus jamais".
    */

    //ajouter
    const ajouter = async (donnees) => {
        const res = await fetch(API,{
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(donnees),
        })
        const nouveau = await res.json()
        setProjets(prev => [...prev, nouveau])
        return nouveau
    }

    //modifier
    const modifier = async (id, donnees) => {
        const res = await fetch(`${API}/${id}`, {
            method:'PUT',
            headers: {'Content-Type' : 'application/json'},
            body: JSON.stringify(donnees),
        })
        const modifie = await res.json()
        setProjets(prev => prev.map(p =>p.id === id ? modifie : p))
        return modifie 
    }

    //supprimer
    const supprimer = async (id) => {
        await fetch(`${API}/${id}`, {method: 'DELETE'})
        setProjets(prev => prev.filter(p => p.id !== id))
    }

    return{ projets, loading, erreur, ajouter, modifier, supprimer }

}