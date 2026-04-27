vi.mock('$app/environment', () => ({ browser: true }));

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { api, ApiError } from './api.service';
import { authToken } from './auth.store';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => (store[key] = value),
    removeItem: (key: string) => delete store[key],
    clear: () => (store = {})
  };
})();

Object.defineProperty(globalThis, 'localStorage', {
  value: localStorageMock
});

// Mock fetch
globalThis.fetch = vi.fn();

describe('API Service - Autenticación', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock.clear();
    authToken.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Login', () => {
    it('debería iniciar sesión correctamente', async () => {
      const mockToken = 'jwt-token';

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ token: mockToken })
      });

      const response = await api.login({
        email: 'test@test.com',
        password: '1234'
      });

      expect(response.token).toBe(mockToken);
      expect(authToken.value).toBe(mockToken);
    });

    it('debería fallar con credenciales incorrectas', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: async () => ({ error: 'Credenciales inválidas' })
      });

      try {
        await api.login({ email: 'x', password: 'x' });
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).status).toBe(401);
      }
    });

    it('debería manejar errores de red', async () => {
      (fetch as any).mockRejectedValueOnce(new Error('Failed to fetch'));

      try {
        await api.login({ email: 'x', password: 'x' });
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).message).toBe(
          'No se pudo conectar con el servidor.'
        );
      }
    });
  });

  describe('Registro', () => {
    it('debería registrar usuario correctamente', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => ({})
      });

      await api.register({ email: 'a', password: 'b' });

      expect(fetch).toHaveBeenCalled();
    });

    it('debería fallar si el email ya existe', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 400,
        json: async () => ({ error: 'El email ya existe' })
      });

      try {
        await api.register({ email: 'a', password: 'b' });
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
      }
    });
  });

  describe('Peticiones con autenticación', () => {
    it('debería incluir token en header Authorization', async () => {
      const token = 'abc';
      authToken.set(token);

      (fetch as any).mockResolvedValueOnce({
        ok: true,
        json: async () => []
      });

      await api.getMovies();

      const callArgs = (fetch as any).mock.calls[0];
      const headers = callArgs[1].headers as Headers;

      expect(headers.get('Authorization')).toBe(`Bearer ${token}`);
    });
  });

  describe('Manejo de errores', () => {
    it('debería lanzar ApiError con código correcto', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Error del servidor' })
      });

      try {
        await api.getMovies();
        expect(true).toBe(false);
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).status).toBe(500);
      }
    });

    it('debería usar fallback si no hay mensaje', async () => {
      (fetch as any).mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({})
      });

      try {
        await api.getMovies();
        expect(true).toBe(false);
      } catch (error) {
        expect((error as ApiError).message).toBe(
          'Ocurrió un error inesperado.'
        );
      }
    });
  });
});