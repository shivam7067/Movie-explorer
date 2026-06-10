import React, { use } from 'react';
import MovieList from '../Componenets/MovieList';
import { useState,useEffect,useRef } from 'react';

function Home() {
     const[movies,setMovies] = useState([]);
     const [loding,setLoading] = useState(false);
     const searchInputRef = useRef(null);
     const fethchMovies = async (query) => {
        try {
            setLoading(true);
            const response=await fetch(`http://www.omdbapi.com/?apikey=96b18ce9&s=${query}`);
            const data=await response.json();
            console.log(data);
            setMovies(data.Search||[]);
        }catch (error) {
            console.error('Error fetching movies:', error);
        } finally {
            setLoading(false);
        }
     }

     useEffect(() => {
        fethchMovies('avengers');
     },[]);

        const handleSearch = (e) => {
            e.preventDefault();
            const query = searchInputRef.current.value.trim();
            if (query) {
                fethchMovies(query);
            }
        }

    return(
        <div className="home">
		<form onSubmit={handleSearch} className="search-form">
			<input ref={searchInputRef} className="searchInput" placeholder="Search for a movie..."/>
			<button type="submit">Search 🔎</button>
		</form>
            {loding ? <p>Loading...</p> : <MovieList movies={movies} />}
		
	</div>	
    )
}

export default Home