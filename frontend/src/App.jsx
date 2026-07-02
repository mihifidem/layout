import "./App.css";
import Card from "./components/Card";

import pato1 from "./assets/img/1.png";
import pato2 from "./assets/img/2.png";
import pato3 from "./assets/img/3.png";

function App() {
  return (
    <main className="container">
      <Card
        imagen={pato1}
        titulo="Panadería El Pato Crujiente"
        descripcion="Especialistas en baguettes y panes artesanales."
      />

      <Card
        imagen={pato2}
        titulo="Duck & Donuts"
        descripcion="Donuts, croissants y dulces recién horneados."
      />

      <Card
        imagen={pato3}
        titulo="La Panadería del Cuac"
        descripcion="El único lugar donde el pan viene con cuac incluido."
      />
    </main>
  );
}

export default App;

