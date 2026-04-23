import './Movie.scss';

function Movie(props) {
    const price = props.price ?? 300;

    return (
        <div className="movie">
            <img src={props.poster} alt={props.title} />
            <h3>{props.title}</h3>

            {props.hall
               ? <p>Sala: {props.hall}</p>
               : <p>Film jos uvek nije u ponudi</p>
            }

            <p>Cena: {price} dinara</p>

             <button onClick={() => props.onReaction(props.title, "Like")}>👍 Like</button>
            <button onClick={() => props.onReaction(props.title, "Dislike")}>👎 Dislike</button>
        </div>
    );
}

export default Movie;