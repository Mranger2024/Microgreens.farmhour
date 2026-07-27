import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
          cookiesToSet.forEach(({ name, value }: { name: string; value: string; options?: any }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }: { name: string; value: string; options?: any }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const url = request.nextUrl.clone();
  
  const isMock = url.searchParams.get("mock") === "true" || request.cookies.get("mock_session")?.value === "true";

  if (isMock && process.env.NODE_ENV === "development") {
    // Inject mock session cookie to persist across navigation
    if (url.searchParams.get("mock") === "true") {
      response.cookies.set("mock_session", "true", { path: "/" });
    }
    return response;
  }

  // 1. Profile protection
  if (url.pathname.startsWith("/profile")) {
    if (!user) {
      url.pathname = "/auth";
      url.searchParams.set("next", request.nextUrl.pathname);
      return NextResponse.redirect(url);
    }
  }

  // 2. Admin dashboard RBAC protection
  if (url.pathname.startsWith("/admin")) {
    if (!user) {
      url.pathname = "/auth";
      url.searchParams.set("next", request.nextUrl.pathname);
      return NextResponse.redirect(url);
    }

    // Query profile for admin role
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!profile || profile.role !== "admin") {
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  // 3. Delivery partner portal RBAC protection
  if (url.pathname.startsWith("/delivery")) {
    if (!user) {
      url.pathname = "/auth";
      url.searchParams.set("next", request.nextUrl.pathname);
      return NextResponse.redirect(url);
    }

    // Query profile for delivery_partner or admin role
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (!profile || (profile.role !== "delivery_partner" && profile.role !== "admin")) {
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/delivery/:path*", "/profile/:path*"],
};
