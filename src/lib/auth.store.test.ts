import { describe, it, expect, beforeEach, vi } from 'vitest';
import { authToken } from './auth.store';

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

describe('Auth Store', () => {
  beforeEach(() => {
    localStorageMock.clear();
    authToken.clear();
  });

  it('guarda token', () => {
    authToken.set('123');
    expect(authToken.value).toBe('123');
  });

  it('limpia token', () => {
    authToken.set('123');
    authToken.clear();
    expect(authToken.value).toBe(null);
  });

  it('restaura token', () => {
    localStorage.setItem('mivideoteca-token', 'abc');
    authToken.refreshFromStorage();
    expect(authToken.value).toBe('abc');
  });
});