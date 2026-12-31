// middleware.ts — pass-through for client-side localStorage authentication
import { NextResponse } from "next/server"

// This middleware does not perform authentication checks.
// AuthProvider handles client-side access to the prototype.
export function middleware() {
  return NextResponse.next()
}

// Sem matcher para não executar em nenhuma rota.
// (Se você já tinha um matcher, remova.)
export const config = {
  matcher: [],
}
