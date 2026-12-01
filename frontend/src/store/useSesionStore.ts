import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// Forma exacta del "usuario" que devuelve POST /api/auth/login
export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol: "usuario" | "admin";
};

// Lo que guarda el store: datos + acciones que los cambian
type SesionState = {
  token: string | null;
  usuario: Usuario | null;
  iniciarSesion: (token: string, usuario: Usuario) => void;
  cerrarSesion: () => void;
};

export const useSesionStore = create<SesionState>()(
  persist(
    (set) => ({
      token: null,
      usuario: null,
      iniciarSesion: (token, usuario) => set({ token, usuario }),
      cerrarSesion: () => set({ token: null, usuario: null }),
    }),
    {
      name: "karu-sesion",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);