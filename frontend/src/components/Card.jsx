function Card({ imagen, titulo, descripcion }) {
    return (
        <div className="card">
            <img src={imagen} alt={titulo} className="card-image" />

            <h2>{titulo}</h2>

            <p>{descripcion}</p>
        </div>
    );
}

export default Card;