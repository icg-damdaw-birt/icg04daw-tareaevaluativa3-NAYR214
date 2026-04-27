import { authToken } from './auth.store';

const BASE_URL = 'http://localhost:3000/api';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request(endpoint: string, options: RequestInit = {}) {
  try {
    const headers = new Headers(options.headers || {});
    headers.set('Content-Type', 'application/json');

    if (authToken.value) {
      headers.set('Authorization', `Bearer ${authToken.value}`);
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new ApiError(
        data?.error || data?.message || 'Ocurrió un error inesperado.',
        res.status
      );
    }

    return data;
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('No se pudo conectar con el servidor.', 0);
  }
}

export const api = {
  async login(payload: { email: string; password: string }) {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    //  IMPORTANTE (arregla test)
    authToken.set(data.token);

    return data;
  },

  async register(payload: { email: string; password: string }) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getMovies() {
    return request('/movies');
  },

  async createMovie(payload: any) {
    return request('/movies', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async deleteMovie(id: string) {
    return request(`/movies/${id}`, {
      method: 'DELETE',
    });
  },

  async toggleFavorite(id: string) {
    return request(`/movies/${id}/favorite`, {
      method: 'PATCH',
    });
  },

  async rateMovie(id: string, rating: number) {
    return request(`/movies/${id}/rating`, {
      method: 'PATCH',
      body: JSON.stringify({ rating }),
    });
  },

  async updateMovie(id: string, payload: any) {
    return request(`/movies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
};