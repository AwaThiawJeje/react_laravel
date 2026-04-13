function ProjetCard({titre, description, lien, technologies }) {
    return(
        <div>
            <h3>{titre}</h3>
            <p>{description}</p>
            <div>
                {technologies.map((tech) =>(
                    <span key={tech}>
                        {tech}
                    </span>
                ))}
            </div>

            <a className="text-pink-400 hover:text-pink-600" href={lien} target="_blank">Voir le projet </a>
           
        </div>    
    );
}

export default ProjetCard;