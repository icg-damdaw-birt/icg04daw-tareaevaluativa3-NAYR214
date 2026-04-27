<script lang="ts">
  import { goto } from '$app/navigation';

  let email = '';
  let password = '';
  let loading = false;

  async function handleRegister(event: Event) {
    event.preventDefault();

    if (!email || !password) {
      alert('Completa todos los campos');
      return;
    }

    loading = true;

    try {
      const res = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      alert('Usuario creado correctamente');

      // 👉 ir a login
      goto('/login');

    } catch (e) {
      console.error(e);
      alert('Error en registro');
    }

    loading = false;
  }
</script>

<h1>Registro</h1>

<form class="form" on:submit={handleRegister}>
  <input type="email" placeholder="Email" bind:value={email} />
  <input type="password" placeholder="Password" bind:value={password} />

  <button type="submit" disabled={loading}>
    {loading ? 'Creando...' : 'Crear cuenta'}
  </button>
</form>

<style>
  .form {
    max-width: 300px;
    margin: 50px auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  input {
    padding: 10px;
  }

  button {
    padding: 10px;
    background: green;
    color: white;
    border: none;
    cursor: pointer;
  }
</style>