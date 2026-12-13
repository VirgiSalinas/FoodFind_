import { NextResponse, type NextRequest } from "next/server";

// Mismo nombre que COOKIE_SESION en src/lib/api.ts.
// No lo importamos de ahí porque api.ts usa cookies() de next/headers,
// que está pensado para páginas y Server Actions, no para el proxy.
const COOKIE_SESION = "karu-token";

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const tieneSesion = request.cookies.has(COOKIE_SESION);

  // 1. Ruta protegida: sin cookie no se entra a Mi cuenta
  if (pathname.startsWith("/mi-cuenta") && !tieneSesion) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 2. Sesión vencida: el interceptor de api.ts manda acá; borramos la cookie vieja
  if (pathname === "/login" && searchParams.get("sesion") === "vencida") {
    const respuesta = NextResponse.next();
    respuesta.cookies.delete(COOKIE_SESION);
    return respuesta;
  }

  return NextResponse.next();
}

// El proxy solo corre en estas rutas (no en imágenes, CSS, etc.)
export const config = {
  matcher: ["/mi-cuenta/:path*", "/login"],
};