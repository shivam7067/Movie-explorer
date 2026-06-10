import MovieCard from './MovieCard';

function MovieList({ movies }) {
    return (
            <div class="movie-list">
                {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))}
		</div>
    )
}

export default MovieList;