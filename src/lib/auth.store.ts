const STORAGE_KEY = 'mivideoteca-token';

export const authToken = {
  value: null as string | null,

  set(token: string | null) {
    this.value = token;

    if (token) {
      localStorage.setItem(STORAGE_KEY, token);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  },

  clear() {
    this.set(null);
  },

  refreshFromStorage() {
    const token = localStorage.getItem(STORAGE_KEY);
    this.value = token;
  }
};