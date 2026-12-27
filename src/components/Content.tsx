import { useState } from 'react';
import { MovieCard } from "./MovieCard";

interface MovieArray{
  imdbID: string;
  Title: string;
  Poster: string;
  Ratings: Array<{
    Source: string;
    Value: string;
  }>;
  Runtime: string;
}

interface PropsContent{

    movies: MovieArray[];
    title: string;
   
}

export function Content(props: PropsContent) {

  const [query, setQuery] = useState('');
  const key = (term: string) => term.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const visible = props.movies.filter(movie => key(movie.Title).includes(key(query)));
  return (
    <main className="container">
      <header>
        <h1>{props.title}</h1>
        <input type="search" value={query} aria-label="Pesquisar nesta categoria"
          placeholder="Pesquisar nesta categoria" onChange={e => setQuery(e.target.value)} />
      </header>
      <p role="status">{visible.length ? `${visible.length} título(s)` : 'Nenhum filme encontrado.'}</p>
      <div className="movies-list">
        {visible.map(movie => (
          <MovieCard key={movie.imdbID} title={movie.Title} poster={movie.Poster}
            runtime={movie.Runtime} rating={movie.Ratings?.[0]?.Value || 'Sem nota'} />
        ))}
      </div>
    </main>
  );
}
