import { create } from "zustand";

// Forma exacta del "usuario" que devuelven POST /api/auth/login y GET /api/auth/perfil
export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol: "usuario" | "admin";
};

// Solo el usuario: el token vive en la cookie httpOnly y el navegador no lo ve
type SesionState = {
  usuario: Usuario | null;
  setUsuario: (usuario: Usuario | null) => void;
};

export const useSesionStore = create<SesionState>()((set) => ({
  usuario: null,
  setUsuario: (usuario) => set({ usuario }),
}));