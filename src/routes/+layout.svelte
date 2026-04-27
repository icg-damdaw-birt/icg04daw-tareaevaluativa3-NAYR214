<script lang="ts">
  import { onMount } from 'svelte';
  import { authToken } from '$lib/auth.store';
  import { goto } from '$app/navigation';

  let token: string | null = null;

  onMount(() => {
    authToken.refreshFromStorage();
    token = authToken.value;
  });

  function logout() {
    authToken.clear();
    token = null;
    goto('/login');
  }
</script>

<header class="header">
  <h2>🎬 MiVideoteca</h2>

  <div class="nav">
    {#if token}
      <button class="logout" on:click={logout}>Cerrar sesión</button>
    {:else}
      <a href="/login">Iniciar sesión</a>
      <a href="/register">Crear cuenta</a>
    {/if}
  </div>
</header>

<slot />

<style>
  :global(body) {
    background: #eaf4ff; /* azul clarito */
    margin: 0;
    font-family: Arial, sans-serif;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    background: #dbeafe;
    color: #111;
  }

  .nav a {
    margin-left: 10px;
    text-decoration: none;
    color: #111;
  }

  .logout {
    background: red;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 6px;
    cursor: pointer;
  }
</style>