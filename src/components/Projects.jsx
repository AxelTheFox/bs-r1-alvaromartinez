import proyectos from '../data/projects';
import ProjectCard from './ProjectCard';

function Projects() {
    return (
        <section id="proyectos" className="container py-5">
            <h2 className="text-center mb-4">Mis proyectos</h2>
            <div className="row">
                {proyectos.map((proyecto) => (
                    <div className="col-12 col-md-6 col-lg-4 mb-4" key={proyecto.nombre}>
                        <ProjectCard proyecto={proyecto} />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects