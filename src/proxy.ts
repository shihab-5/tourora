import { NextRequest, NextResponse } from "next/server";

const ADMIN_EMAIL = "ibrik@ibrik.com";

function parseJwtPayload(token: string): { email?: string; id?: string } | null {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export function proxy(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const pathname = req.nextUrl.pathname;

  const payload = token ? parseJwtPayload(token) : null;
  const isAuthenticated = !!payload;
  const userEmail = payload?.email?.toLowerCase();
  const isAdmin = userEmail === ADMIN_EMAIL.toLowerCase();

  // Route Categories
  const isDashboardRoute = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isProductDetailsRoute = pathname.startsWith("/products/") && pathname !== "/products";
  const isAdminProductAction = pathname.startsWith("/products/create") || pathname.startsWith("/products/manage");

  // 1. Require Authentication for Protected Routes
  const requiresAuth = isDashboardRoute || isAdminRoute || isProductDetailsRoute;

  if (requiresAuth && !isAuthenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Role-Based Access Control (RBAC)
  if (isAuthenticated) {
    // Admin (ibrik@ibrik.com) trying to access Customer Dashboard -> Redirect to Admin Dashboard
    if (isDashboardRoute && isAdmin) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }

    // Customer/Regular User trying to access Admin routes or Admin product actions -> Redirect to Customer Dashboard
    if ((isAdminRoute || isAdminProductAction) && !isAdmin) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/dashboard",
    "/admin/:path*",
    "/admin",
    "/products/:path*",
  ],
};
