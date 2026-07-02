import './boton.css'
function Boton({ texto, onClick }) {
  return (
    <button className="boton" onClick={onClick}>
      {texto}
    </button>
  )
}