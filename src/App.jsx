export default function App() {
  const ubicacion = 'UPATecO, Ciudad Educativa, Avenida Constitución Nacional, Salta, Argentina'
  const consulta = encodeURIComponent(ubicacion)
  const mapa = `https://maps.google.com/maps?q=${consulta}&z=16&output=embed`
  const enlace = `https://www.google.com/maps/search/?api=1&query=${consulta}`

  return (
    <>
      <header className="encabezado">
        <span>UPATecO · Programación Web II</span>
        <h1>Ubicación de la universidad</h1>
        <p>Universidad Provincial de Administración, Tecnología y Oficios</p>
      </header>
      <main className="contenedor">
        <section className="tarjeta" aria-labelledby="sede">
          <h2 id="sede">Sede central · Salta Capital</h2>
          <p>Ciudad Educativa, Av. Constitución Nacional s/n, barrio Pereyra Rozas.</p>
          <iframe
            className="mapa"
            src={mapa}
            title="Mapa de ubicación de la UPATecO en Salta"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="boton" href={enlace} target="_blank" rel="noopener noreferrer">
            Ver en Google Maps
          </a>
        </section>
      </main>
      <footer>Programación Web II · Examen final · Grupo 1 · Diciembre 2026</footer>
    </>
  )
}
