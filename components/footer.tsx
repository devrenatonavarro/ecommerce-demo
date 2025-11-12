export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">LOBITO SHOP</h3>
            <p className="text-primary-foreground/80">Moda contemporánea de calidad premium</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Productos</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Hombres
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Mujeres
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Accesorios
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Información</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Devoluciones
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Términos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 LOBITO SHOP. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
