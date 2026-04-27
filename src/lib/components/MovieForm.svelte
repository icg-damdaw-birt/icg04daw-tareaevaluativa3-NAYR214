<script lang="ts">
  import type { Movie, MovieFormSubmit } from '$lib/types';

  let {
    isSubmitting = $bindable(false),
    initialMovie = $bindable<Movie | null>(null),
    submitLabel = 'Añadir película',
    showCancel = false,
    onsubmit,
    oncancel
  }: {
    isSubmitting?: boolean;
    initialMovie?: Movie | null;
    submitLabel?: string;
    showCancel?: boolean;
    onsubmit?: (data: MovieFormSubmit) => void;
    oncancel?: () => void;
  } = $props();

  // Estado
  let title = $state('');
  let director = $state('');
  let year = $state<string | number>('');
  let posterUrl = $state('');
  let rating = $state<number>(1); // ⭐ NUEVO
  let error = $state<string | null>(null);
  let lastInitialId = $state<string | null>(null);

  function resetForm() {
    title = '';
    director = '';
    year = '';
    posterUrl = '';
    rating = 1; // ⭐ reset
    error = null;
  }

  // Sync con edición
  $effect(() => {
    if (initialMovie && initialMovie.id !== lastInitialId) {
      title = initialMovie.title ?? '';
      director = initialMovie.director ?? '';
      year = initialMovie.year != null ? String(initialMovie.year) : '';
      posterUrl = initialMovie.posterUrl ?? '';
      rating = initialMovie.rating ?? 1; // ⭐ cargar rating
      error = null;
      lastInitialId = initialMovie.id;
    } else if (!initialMovie && lastInitialId !== null) {
      resetForm();
      lastInitialId = null;
    }
  });

  function validateForm(): boolean {
    error = null;

    if (!title.trim()) {
      error = 'El título es obligatorio';
      return false;
    }

    if (!director.trim()) {
      error = 'El director es obligatorio';
      return false;
    }

    const yearNum = parseInt(String(year), 10);
    if (!yearNum || yearNum < 1800 || yearNum > new Date().getFullYear() + 5) {
      error = 'Introduce un año válido';
      return false;
    }

    if (rating < 1 || rating > 5) {
      error = 'El rating debe estar entre 1 y 5';
      return false;
    }

    return true;
  }

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    
    if (!validateForm()) return;

    const payload: MovieFormSubmit = {
      id: initialMovie?.id,
      title: title.trim(),
      director: director.trim(),
      year: Number(year),
      posterUrl: posterUrl.trim() || undefined,
      rating // ⭐ añadido
    };

    onsubmit?.(payload);

    if (!initialMovie) {
      resetForm();
    }
  }

  function handleCancel() {
    oncancel?.();
  }
</script>

<form class="space-y-4" onsubmit={handleSubmit}>
  <div class="grid gap-4 md:grid-cols-2">
    
    <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
      Título
      <input
        bind:value={title}
        class="rounded border border-slate-300 px-3 py-2"
        required
        type="text"
      />
    </label>

    <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
      Director
      <input
        bind:value={director}
        class="rounded border border-slate-300 px-3 py-2"
        required
        type="text"
      />
    </label>

    <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
      Año
      <input
        bind:value={year}
        class="rounded border border-slate-300 px-3 py-2"
        min="1888"
        required
        type="number"
      />
    </label>

    <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
      Póster (URL)
      <input
        bind:value={posterUrl}
        class="rounded border border-slate-300 px-3 py-2"
        type="url"
      />
    </label>

    <!-- ⭐ RATING -->
    <label class="flex flex-col gap-1 text-sm font-medium text-slate-700">
      Rating (1–5)
      <input
        bind:value={rating}
        type="number"
        min="1"
        max="5"
        class="rounded border border-slate-300 px-3 py-2"
      />
    </label>

  </div>

  {#if error}
    <p class="text-sm text-red-600">{error}</p>
  {/if}

  <div class="flex flex-col gap-2 sm:flex-row">
    {#if showCancel}
      <button type="button" onclick={handleCancel}>
        Cancelar
      </button>
    {/if}

    <button disabled={isSubmitting} type="submit">
      {isSubmitting ? 'Guardando...' : submitLabel}
    </button>
  </div>
</form>