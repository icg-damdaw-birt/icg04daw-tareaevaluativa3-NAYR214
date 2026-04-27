<script lang="ts">
  import { authToken } from '$lib/auth.store';
  import { api } from '$lib/api.service';
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let error = '';
  let loading = false;

  async function handleLogin() {
    console.log('CLICK LOGIN'); // 🔥 para debug

    error = '';

    if (!email || !password) {
      error = 'Completa todos los campos';
      return;
    }

    loading = true;

    try {
      const res = await api.login({ email, password });

      console.log('RESPUESTA API:', res); // 🔥 ver qué devuelve

      // 🔥 IMPORTANTE: el backend devuelve { token: "..." }
      if (!res?.token) {
        throw new Error('No se recibió token');
      }

      authToken.set(res.token);

      goto('/');
    } catch (e: any) {
      console.error('ERROR LOGIN:', e);
      error = e?.message || 'Error al iniciar sesión';
    }

    loading = false;
  }
</script>

<h1>Iniciar sesión</h1>

<form on:submit|preventDefault={handleLogin} class="form">
  <input bind:value={email} placeholder="Email" />
  <input bind:value={password} type="password" placeholder="Contraseña" />

  <button type="submit" disabled={loading}>
    {loading ? 'Cargando...' : 'Entrar'}
  </button>

  {#if error}
    <p class="error">{error}</p>
  {/if}

  <a href="/register">Crear cuenta</a>
</form>

<style>
  .form {
    max-width: 300px;
    margin: 40px auto;
    display: flex;
    flex-direction: column;
  }

  input {
    margin-bottom: 10px;
    padding: 8px;
  }

  button {
    padding: 10px;
    background: blue;
    color: white;
    border: none;
  }

  .error {
    color: red;
    margin-top: 10px;
  }
</style>