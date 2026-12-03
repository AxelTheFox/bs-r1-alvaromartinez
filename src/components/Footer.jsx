function Footer() {
    const anyActual = new Date().getFullYear()
    return (
        <footer id="contacto" className="bg-dark text-white text-center py-4">
            <p>Puedes encontrarme en:</p>
            <a href="https://github.com/AxelTheFox" target="_blank" rel="noopener noreferrer" className="text-white mx-2">GitHub</a>
            <p className="mt-3 mb-0">© {anyActual} Mi Portfolio</p>
        </footer>
    );
}

export default Footer;