function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#inicio">Mi Portfolio</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="menu">
                    <div className="navbar-nav ms-auto">
                        <a className="nav-link" href="#inicio">Inicio</a>
                        <a className="nav-link" href="#sobre-mi">Sobre mí</a>
                        <a className="nav-link" href="#habilidades">Habilidades</a>
                        <a className="nav-link" href="#proyectos">Proyectos</a>
                        <a className="nav-link" href="#contacto">Contacto</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;