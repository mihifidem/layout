import Boton from '../components/Boton';
function Home() {
  return (
    <div>
      <h1>Bienvenido a la página de inicio</h1>
      <p>Esta es la página principal de nuestro sitio web.</p>
      <Boton texto="Haz clic aquí" onClick={() => alert('¡Botón clickeado!')} />

    </div>
  );
}
export default Home;