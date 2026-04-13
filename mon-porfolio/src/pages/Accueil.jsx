function Accueil ({pseudo}) {
    return(
        <div  className="text-center py-24 px-4">
            <h1  className="text-5xl font-bold text-gray-900 mb-4">Salut je suis <span>{pseudo}</span></h1>
            <p className="text-xl text-gray-500 mb-8">Etudiante en 3 eme anne licence informatic option genie logiciel</p>
            <p className="text-xl text-gray-500 mb-8">bienvenu sur mon porfolio</p>
            <a 
                href="/projets"
                className="bg-pink-400 text-white px-6 py-3 rounded-xl hover:bg-pink-500 transition-colors"
            >Voir mes projets</a>
        </div>
    )
}
export default Accueil