import { describe, it, expect, vi } from 'vitest';
import { moviesStore } from './movies.store';
import { api } from './api.service';

// Mock de la API
vi.mock('./api.service', () => ({
  api: {
    rateMovie: vi.fn()
  }
}));

describe('rateMovie', () => {
  it('should call api.rateMovie with correct params', async () => {
    // simulamos respuesta de la API
    (api.rateMovie as any).mockResolvedValue({});

    // llamamos al método
    await moviesStore.rateMovie('1', 8);

    // comprobamos que se llamó bien
    expect(api.rateMovie).toHaveBeenCalledWith('1', 8);
  });
});