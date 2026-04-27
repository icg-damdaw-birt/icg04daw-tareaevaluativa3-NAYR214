import { writable } from 'svelte/store';
import { api } from './api.service';

function createMoviesStore() {
  const { subscribe, set, update } = writable<any[]>([]);

  async function loadMovies() {
    try {
      const movies = await api.getMovies();
      set(movies);
    } catch (error) {
      console.error('Error cargando películas:', error);
      set([]);
    }
  }

  return {
    subscribe,
    loadMovies,

    createMovie: async (movie: any) => {
      const created = await api.createMovie(movie);
      update(movies => [...movies, created]);
    },

    deleteMovie: async (id: string) => {
      await api.deleteMovie(id);
      update(movies => movies.filter(m => m.id !== id));
    },

    toggleFavorite: async (id: string) => {
      const updated = await api.toggleFavorite(id);
      update(movies =>
        movies.map(m => (m.id === id ? updated : m))
      );
    },

    //  LO IMPORTANTE DE LA TAREA
    rateMovie: async (id: string, rating: number) => {
      let oldRating: number | undefined;

      //  optimistic update
      update(movies =>
        movies.map(m => {
          if (m.id === id) {
            oldRating = m.rating;
            return { ...m, rating };
          }
          return m;
        })
      );

      try {
        const updated = await api.rateMovie(id, rating);

        update(movies =>
          movies.map(m => (m.id === id ? updated : m))
        );
      } catch (error) {
        // ❌ rollback
        update(movies =>
          movies.map(m =>
            m.id === id ? { ...m, rating: oldRating } : m
          )
        );

        console.error(error);
      }
    },

    updateMovie: async (id: string, movie: any) => {
      const updated = await api.updateMovie(id, movie);
      update(movies =>
        movies.map(m => (m.id === id ? updated : m))
      );
    }
  };
}

export const moviesStore = createMoviesStore();