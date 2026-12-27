import { useEffect, useState } from 'react';


import { SideBar } from './components/SideBar';


import { api } from './services/api';

import './styles/global.scss';

import './styles/sidebar.scss';
import './styles/content.scss';
import { Content } from './components/Content';

interface GenreResponseProps {
  id: number;
  name: 'action' | 'comedy' | 'documentary' | 'drama' | 'horror' | 'family';
  title: string;
}

interface MovieProps {
  imdbID: string;
  Title: string;
  Poster: string;
  Ratings: Array<{
    Source: string;
    Value: string;
  }>;
  Runtime: string;
}

export function App() {
  const [selectedGenreId, setSelectedGenreId] = useState(1);

  const [genres, setGenres] = useState<GenreResponseProps[]>([]);

  const [movies, setMovies] = useState<MovieProps[]>([]);
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let current = true;
    setState('loading');
    Promise.all([
      api.get<GenreResponseProps[]>('genres'),
      api.get<MovieProps[]>(`movies/?Genre_id=${selectedGenreId}`)
    ]).then(([categories, results]) => {
      if (!current) return;
      setGenres(categories.data);
      setMovies(results.data);
      setState('ready');
    }).catch(() => { if (current) setState('error'); });
    return () => { current = false; };
  }, [selectedGenreId, retry]);

  const selected = genres.find(item => item.id === selectedGenreId);
  return (
    <div className="watch">
      <SideBar callback={setSelectedGenreId} genres={genres} selectedGenreId={selectedGenreId} />
      {state === 'loading' && <p className="notice" role="status">Carregando catálogo…</p>}
      {state === 'error' && <div className="notice" role="alert">
        <p>Não foi possível consultar o catálogo.</p>
        <button onClick={() => setRetry(n => n + 1)}>Tentar novamente</button>
      </div>}
      {state === 'ready' && <Content title={selected?.title || 'Catálogo'} movies={movies} />}
    </div>
  );
}
