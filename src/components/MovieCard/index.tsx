import './styles.css'

interface IMovieCardProps { 
    movie: { 
        title: string
        release_date: string
        url: string
    }
}

function MovieCard({ movie }: IMovieCardProps) {
    function handleLikeClick() {
        alert("Clicked!");
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={handleLikeClick}>
                        ♥
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date}</p>
            </div>
        </div>
    )
}

export default MovieCard;