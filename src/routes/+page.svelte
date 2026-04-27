<script lang="ts">
  import { onMount } from 'svelte';
  import { moviesStore } from '$lib/movies.store';
  import { authToken } from '$lib/auth.store';

  let movies: any[] = [];
  let token: string | null = null;

  let title = '';
  let director = '';
  let year = '';
  let poster = '';
  let loading = false;

  let editingId: string | null = null;

  moviesStore.subscribe(value => movies = value);

  onMount(() => {
    authToken.refreshFromStorage();
    token = authToken.value;

    if (token) {
      moviesStore.loadMovies();
    }
  });

  async function handleAddMovie() {
    if (!title.trim() || !director.trim() || !year) {
      alert('Completa todos los campos');
      return;
    }

    loading = true;

    const movieData = {
      title: title.trim(),
      director: director.trim(),
      year: Number(year),
      posterUrl: poster.trim() || 'https://via.placeholder.com/300x450'
    };

    await moviesStore.createMovie(movieData);

    resetForm();
    loading = false;
  }

  function startEdit(movie) {
    editingId = movie.id;
    title = movie.title;
    director = movie.director;
    year = movie.year;
    poster = movie.posterUrl;
  }

  async function handleUpdate() {
    if (!editingId) return;

    loading = true;

    await moviesStore.updateMovie(editingId, {
      title,
      director,
      year: Number(year),
      posterUrl: poster
    });

    resetForm();
    loading = false;
  }

  async function handleDelete(id: string) {
    if (!confirm('¿Seguro?')) return;
    await moviesStore.deleteMovie(id);
  }

  async function handleFavorite(id: string) {
    await moviesStore.toggleFavorite(id);
  }

  async function handleRate(id: string, rating: number) {
    await moviesStore.rateMovie(id, rating);
  }

  function resetForm() {
    title = '';
    director = '';
    year = '';
    poster = '';
    editingId = null;
  }
</script>

<h1 class="title">🎬 MiVideoteca</h1>

{#if token}
  <div class="container">

    <!-- IZQUIERDA -->
    <div class="left">

      {#if movies.length === 0}
        <p class="empty">No hay películas aún 🎬</p>
      {/if}

      <div class="movies-grid">
        {#each movies as movie}
          <div class="movie-card">

            <img
              src={movie.posterUrl || 'https://via.placeholder.com/300x450'}
              alt="poster"
            />

            <h3>{movie.title}</h3>
            <p>{movie.director} ({movie.year})</p>

            <button class="fav" on:click={() => handleFavorite(movie.id)}>
              {movie.isFavorite ? '❤️' : '🤍'}
            </button>

            <div class="stars">
              {#each [1,2,3,4,5] as star}
                <span on:click={() => handleRate(movie.id, star * 2)}>
                  {star <= Math.round((movie.rating || 0) / 2) ? '⭐' : '☆'}
                </span>
              {/each}
            </div>

            <div class="actions">
              <button on:click={() => startEdit(movie)}>✏️</button>
              <button class="delete" on:click={() => handleDelete(movie.id)}>🗑️</button>
            </div>

          </div>
        {/each}
      </div>
    </div>

    <!-- DERECHA -->
    <div class="right">
      <div class="form-card">
        <h2>{editingId ? 'Editar película' : 'Añadir película'}</h2>

        <input bind:value={title} placeholder="Título" />
        <input bind:value={director} placeholder="Director" />
        <input bind:value={year} type="number" placeholder="Año" />
        <input bind:value={poster} placeholder="Poster URL" />

        <button on:click={editingId ? handleUpdate : handleAddMovie}>
          {editingId ? 'Actualizar' : 'Agregar'}
        </button>
      </div>
    </div>

  </div>

{:else}
  <div class="auth-box">
    <p>No estás logueado</p>
    <a href="/login">Login</a>
    <a href="/register">Registro</a>
  </div>
{/if}

<style>
  .title {
    text-align: center;
    margin: 20px;
    color: #111;
  }

  .container {
    display: grid;
    grid-template-columns: 3fr 1fr;
    gap: 20px;
    padding: 20px;
  }

  .movies-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }

  .movie-card {
    background: white;
    color: #111;
    padding: 15px;
    border-radius: 10px;
    text-align: center;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }

  .movie-card img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    border-radius: 8px;
  }

  .fav {
    font-size: 28px;
    background: none;
    border: none;
    cursor: pointer;
  }

  .stars span {
    font-size: 22px;
    cursor: pointer;
  }

  .actions {
    margin-top: 10px;
  }

  .delete {
    background: red;
    color: white;
    border: none;
    padding: 6px;
  }

  .right {
    position: sticky;
    top: 20px;
  }

  .form-card {
    background: white;
    color: #111;
    padding: 20px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }

  .form-card input {
    margin-bottom: 10px;
    padding: 10px;
    background: #f5f5f5;
    border: 1px solid #ccc;
    color: #111;
  }

  .form-card button {
    background: #1877f2;
    color: white;
    padding: 10px;
    border: none;
  }

  .empty {
    text-align: center;
    color: #111;
  }
</style>