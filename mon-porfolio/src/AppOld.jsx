import { useState } from 'react'
import Navbar from './components/NavBar'
import './App.css'
import ProjetCard from './components/ProjetCard'
import Hero from './components/Hero'
import Footer from './components/Footer'
const tousLesProjets = [
    { id: 1, titre: 'Todo App', categorie: 'React',
    description: 'Gestion de tâches', technologies: ['React', 'CSS'] },
    { id: 2, titre: 'API Météo', categorie: 'API',
      description: 'Météo en temps réel', technologies: ['React', 'API'] },
    { id: 3, titre: 'Portfolio', categorie: 'React',
      description: 'Ce portfolio !', technologies: ['React', 'Vite'] },
];

function App() {
  
  const [filtre, setFiltre] = useState('tous');

  const projetsFiltres = filtre === 'tous' ? tousLesProjets
  : tousLesProjets.filter(p => p.categorie === filtre);

  return (
    <div>
        <Navbar />

        <Hero prenom="Awa" pseudo="Miss Smarrrtttt" />

        <section>
          <h2>Mes projets</h2>

          <div>
            {['tous', 'React', 'API'].map(cas => (
              <button key={cas}
                onClick={() => setFiltre(cas)}
              >
                {cas}
              </button>
            ))}
          </div>

          <div>
            {projetsFiltres.map(projet => (
              <ProjetCard
                key={projet.id} {...projet}
                // {...projet} équivaut à écrire toutes les props à la main : titre={projet.titre} description={projet.description}
              />
            ))}
          </div>
        </section>
        
        <Footer />
        {/* <button onClick={() => setFiltre('tous')}>Tous</button>
        <button onClick={() => setFiltre('React')}>React</button>
        <button onClick={() => setFiltre('API')}>Api</button>
        <div>
          {projetsFiltres.map(projet => (
            <ProjetCard
              key={projet.id} {...projet}
              // {...projet} équivaut à écrire toutes les props à la main : titre={projet.titre} description={projet.description}
            />
          ))}
        </div> */}
        {/* <ProjetCard 
            titre = "Todo App"
            description= "Une application de gestion des taches"
            lien="http://github.com/..."
            technologies={['React', 'CSS']}
          /> */}
    </div>
  )
}

export default App
