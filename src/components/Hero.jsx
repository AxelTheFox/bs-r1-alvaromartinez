import fotoPerfil from "../assets/profile.webp";

function Hero() {
    return (
        <section id="inicio" className="bg-dark text-white py-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-12 col-md text-center">
                        <img src={fotoPerfil} alt="Foto de perfil" className="img-fluid rounded-circle" width={200}></img>
                    </div>
                    <div className="col-12 col-md-6 text-center text-md-start">
                        <h1>Hola, soy Axel</h1>
                        <p className="lead">Estudiante en Desarrollo de Aplicaciones Web y apasionado del hardware y la tecnología</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;