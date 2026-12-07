import habilidades from '../data/skills'

function Skills() {
    return (
        <section id="habilidades" className="container py-5">
            <div className="col-12 col-md-8 col-lg-6 mx-auto">
                <h2 className="text-center mb-4">Mis habilidades</h2>
                {habilidades.map((habilidad) => (
                    <div className="mb-3" key={habilidad.nombre}>
                        <p>{habilidad.nombre}</p>
                        <div className="progress">
                            <div className="progress-bar" style={{ width: `${habilidad.nivel}%` }}>
                                {habilidad.nivel}%
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;