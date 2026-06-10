import{ Link } from 'react-router-dom';
import{ useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const response = await fetch(`http://www.omdbapi.com/?apikey=96b18ce9&i=${id}`);
                const data = await response.json();
                setMovie(data);
            } catch (error) {
                console.error('Error fetching movie details:', error);
            }
        };
if (id) {
            fetchMovie();
        }
       
    }, [id]);
if (!movie) {
        return <p>Loading...</p>;
    }
   

    return (
        <div>
	
	<div className="movie-detail">
		<h2>{movie.Title}</h2>
		<img alt={movie.Title} src={movie.Poster} />
		<p><strong>Genre:</strong> {movie.Genre}</p>
		<p><strong>Released:</strong> {movie.Released}</p>
		<p><strong>Plot:</strong> {movie.Plot}</p>
	</div>
        </div>
    );
}

export default MovieDetails;