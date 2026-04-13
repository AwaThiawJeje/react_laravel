import { useState, useEffect, use } from 'react'
import {useParams, Link} from 'react-router-dom'

function ProjectDetail() {
    const { id } = useParams()
    const [projet, setProjet] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://localhost:8000/api/projets/${id}`)
        .then(res => res.json())
        .then(data => { setProjet(data); setLoading(false) })
    }, [id])

    if (loading) return <div className="text-center py-24 text-gray-500">Chargement...</div>
    if (!projet) return <div className="text-center py-24 text-red-500">Projet introuvable</div>

    return(
        <section className="max-w-2xl mx-auto px-4 py-16">
            <Link to="/projets" className="text-pink-600 text-sm hover:underline mb-6 block">
                ← Retour aux projets
            </Link>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">{projet.titre}</h1>
            <p className="text-gray-500 leading-relaxed mb-6">{projet.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
                {projet.technologies?.map(tech => (
                <span key={tech}
                    className="bg-pink-100 text-pink-700 text-sm font-medium px-3 py-1 rounded-full">
                    {tech}
                </span>
                ))}
            </div>

            {projet.lien && (
                <a href={projet.lien} target="_blank"
                className="inline-block bg-pink-600 text-white px-6 py-3 rounded-xl hover:bg-pink-700 transition-colors font-medium">
                Voir sur GitHub →
                </a>
            )}
        </section>
    )
}

export default ProjectDetail