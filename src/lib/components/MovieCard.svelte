```svelte
<script lang="ts">
  export let movie: any;
  export let onDelete: (id: string) => void;
  export let onFavorite: (id: string) => void;
  export let onRate: (id: string, rating: number) => void;
  export let onEdit: (movie: any) => void;
</script>

<div class="movie-card">
  <img
    src={movie.posterUrl || 'https://via.placeholder.com/300x450'}
    alt={movie.title}
  />

  <h3>{movie.title}</h3>
  <p>{movie.director} ({movie.year})</p>

  <!-- FAVORITO -->
  <button class="fav" on:click={() => onFavorite(movie.id)}>
    {movie.isFavorite ? '❤️' : '🤍'}
  </button>

  <!-- RATING -->
  <div class="stars">
    {#each [1,2,3,4,5] as star}
      <span
        class="star"
        on:click={() => onRate(movie.id, star * 2)}
      >
        {star <= Math.round((movie.rating || 0) / 2) ? '⭐' : '☆'}
      </span>
    {/each}
  </div>

  <!-- ACCIONES -->
  <div class="actions">
    <button on:click={() => onEdit(movie)}>✏️</button>
    <button class="delete" on:click={() => onDelete(movie.id)}>🗑️</button>
  </div>
</div>

<style>
  .movie-card {
    background: white;
    padding: 10px;
    border-radius: 10px;
    text-align: center;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  }

  img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    border-radius: 6px;
  }

  .fav {
    background: none;
    border: none;
    font-size: 22px;
    cursor: pointer;
  }

  .stars {
    margin: 10px 0;
  }

  .star {
    cursor: pointer;
    font-size: 20px;
  }

  .actions {
    display: flex;
    justify-content: space-around;
    margin-top: 10px;
  }

  .delete {
    background: red;
    color: white;
    border: none;
    padding: 6px;
    border-radius: 6px;
  }
</style>
```
