import './Movie.scss';

function Movie(props) {
    return (
        <div className="movie">
            <img src="https://i.pinimg.com/736x/aa/f7/05/aaf705e06726ce3881288ae4be3ac5fe.jpg" alt={props.title} />
            <h3>{props.title}</h3>
            <p>Sala: {props.hall}</p>
            <p>Cena: {props.price}</p>
        </div>
    );
}

export default Movie;