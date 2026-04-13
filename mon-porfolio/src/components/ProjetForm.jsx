import { useState } from 'react'

const vide = {
    titre: '',
    description: '',
    lien: '',
    technologies: ''
}

function ProjetForm({initial = vide, onSubmit, onAnnuler}) {
    const [form, setForm] = useState({
        ...initial,
        // technologie estun tableau so
        technologies: Array.isArray(initial.technologies) 
        ? initial.technologies.join(',')
        : initial.technologies
    })

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSumbit = (e) => {
        e.preventDefault() 
        onSubmit({
            ...form,
            //on reconverti le tableau
            technologies: form.technologies.split(',').map(t => t.trim()).filter(Boolean)
        })
    }

    return (

        <form onSubmit={handleSumbit} className="flex flex-col gap-4">
            <input 
                type="text" 
                name="titre"
                value={form.titre}
                onChange={handleChange}
                placeholder='Titre du projet'
                required
                className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400" 
            />
            <textarea name="description" id="description"
                value={form.description}
                onChange={handleChange}
                rows="3" required
                placeholder='Description'
                className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            >
            </textarea>
            <input type="text" 
                name="lien"
                onChange={handleChange}
                value={form.lien}
                placeholder="Lien github (opt)"
                className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <input type="text" 
                name="technologies"
                value={form.technologies}
                onChange={handleChange}
                placeholder='Technolies : react , laravel, css'
                required
                className="border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <div className="flex gab-3">
                <button type='submit'
                    className="flex-1 bg-pink-600 text-white py-3 rounded-xl hover:bg-pink-700 transition-colors font-medium"
                >
                    Enregistrer
                </button>
                {onAnnuler && (
                    <button type='button'onClick={onAnnuler}
                        className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                        Annuler
                    </button>
                )}
            </div>
        </form>
    )
}

export default ProjetForm