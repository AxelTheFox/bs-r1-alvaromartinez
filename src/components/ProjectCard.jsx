function ProjectCard({ proyecto }) {
    return (
        <div className="card h-100">
            <div className="card-body">
                <h5 className="card-title">{proyecto.nombre}</h5>
                <p className="card-text">{proyecto.descripcion}</p>
                <p className="text-secondary">{proyecto.tecnologia}</p>
                <a href={proyecto.enlace} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Ver en GitHub</a>
            </div>
        </div>
    )
}

export default ProjectCard