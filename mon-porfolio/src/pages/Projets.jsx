import { useState } from "react"
import ProjetCard from "../components/ProjetCard"
import { Link } from 'react-router-dom'
import { useProjets } from '../hooks/useProjets'
import ProjetForm from '../components/ProjetForm'

// const projets = [
//   { id: 1, titre: 'Todo App', description: 'Gestion de tâches', technologies: ['React', 'CSS'], lien: '#' },
//   { id: 2, titre: 'Météo App', description: 'Météo en temps réel', technologies: ['React', 'API'], lien: '#' },
//   { id: 3, titre: 'Portfolio', description: 'Ce portfolio !', technologies: ['React', 'Tailwind'], lien: '#' },
// ];

function Projets() {
    
    const { projets, loading, erreur, ajouter, modifier, supprimer } = useProjets()
    const [showForm, setShowForm] = useState(false)
    const [enModif, setEnModif] = useState(null) // projet en cours de modif
    const [confirmation, setConfirmation] = useState(null) // id a supprimer

    //add
    const handleAjouter = async (donnees) => {
        await ajouter(donnees)
        setShowForm(false)
    }

    //modify
    const handleModifier = async (donnees) => {
        await modifier(enModif.id, donnees)
        setEnModif(null)
    }

    //supprimer avec confirmation
    const handleSupprimer = async () => {
        await supprimer(confirmation)
        setConfirmation(null)
    }

    if (loading) return (
        <div className="max-w-5xl mx-auto px-4 py-16">
            Chargement...
        </div>
    )

    if(erreur) return (
        <div className="tex-center py-24 text-reed-500">
            {erreur}
        </div>
    )

    return(
        <section className="max-w-5xl mx-auto px-4 py-16">

            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Mes projets</h2>
                <button onClick={() => { setShowForm(true); setEnModif(null) }}
                    className="bg-pink-600 text-white px-5 py-2 rounded-xl hover:bg-pink-700 transition-colors font-medium"
                >
                    Ajouter 
                </button>
            </div>

            {showForm &&(
                <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
                    <h3 className="text-lg font-bold mb-4">Nouveau projet</h3>
                    <ProjetForm onSubmit={handleAjouter} 
                        onAnnuler={() => setShowForm(false)}
                    />
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projets.map(projet => (
                    <div key={projet.id} className="border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-lg transition-all">
                        {enModif?.id === projet.id ? (
                            <>
                                <h3 className="text-sm font-bold text-pink-600 mb-4">Modifier le projet</h3>
                                <ProjetForm initial = {projet}
                                    onSubmit={handleModifier}
                                    onAnnuler={() => setEnModif(null)}
                                />
                            </>
                        ) : (
                            <>
                            {/* mode affichage */}
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{projet.titre}</h3>
                            <p className="text-gray-500 text-sm mb-4 leading-relaxed">{projet.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {projet.technologies?.map(tech => (
                                    <span key={tech}
                                        className="bg-pink-100 text-pink-700 text-xs font-medium px-3 py-1 rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            {/* actions */}
                            <div>
                                <Link to={`/projets/${projet.id}`}
                                    className="text-pink-600 text-sm font-medium hover:text-pink-800"
                                >
                                    Voir
                                </Link>
                                <button onClick={() => {setEnModif(projet); setShowForm(false)}}
                                    className="text-gray-500 text-sm hover:text-gray-800"    
                                >
                                    Modifier
                                </button>
                                <button  onClick={() => setConfirmation(projet.id)}
                                    className="text-lg font-bold text-gray-900 mb-2"
                                >
                                    Supprimer
                                </button>
                            </div>
                            </>
                        )}
                    </div>
                    // <ProjetCard key={projet.id} {...projet} />
                ))}
            </div>
            {/* modal confirmaion sup */}
            {confirmation && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 shadow-xl">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Supprimer ce projet ?</h3>
                        <p className="text-gray-500 text-sm mb-6">Cette action est irreversible </p>
                        <div className="flex gap-3">
                            <button onClick={handleSupprimer}
                                className="flex-1 bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition-colors font-medium"
                            >
                                Supprimer
                            </button>
                            <button onClick={() => setConfirmation(null)}
                                className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-xl hover:bg-gray-50"
                            >
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Projets