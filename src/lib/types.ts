// Tipos compartidos

export interface Credentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends Credentials {
  confirmPassword?: string;
}

//  Modelo principal
export interface Movie {
  id: string;
  title: string;
  director: string;
  posterUrl?: string | null;
  year?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;

  isFavorite: boolean; //  obligatorio
  rating?: number;     //  opcional
}

//  Payload
export interface MoviePayload {
  title: string;
  director: string;
  posterUrl?: string;
  year?: number;
  rating?: number;
}

export interface LoginResponse {
  token: string;
}