import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { WP_URL } from "@/lib/wc";

const CART_TOKEN_COOKIE = "wc_cart_token";
const NONCE_COOKIE = "wc_nonce";

async function proxyStoreCart(method: string, endpoint: string, body?: unknown) {
  const cookieStore = await cookies();
  const cartToken = cookieStore.get(CART_TOKEN_COOKIE)?.value;
  const nonce = cookieStore.get(NONCE_COOKIE)?.value;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (cartToken) headers["Cart-Token"] = cartToken;
  if (nonce) headers["Nonce"] = nonce;

  const res = await fetch(`${WP_URL}/wp-json/wc/store/v1/${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  const nextRes = NextResponse.json(data, { status: res.status });

  const newToken = res.headers.get("Cart-Token");
  const newNonce = res.headers.get("Nonce");
  if (newToken) {
    nextRes.cookies.set(CART_TOKEN_COOKIE, newToken, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }
  if (newNonce) {
    nextRes.cookies.set(NONCE_COOKIE, newNonce, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return nextRes;
}

export async function GET() {
  return proxyStoreCart("GET", "cart");
}

export async function POST(req: Request) {
  const { action, id, quantity, key } = (await req.json()) as {
    action: "add" | "update" | "remove" | "clear";
    id?: number;
    quantity?: number;
    key?: string;
  };

  if (action === "add" && id) {
    return proxyStoreCart("POST", "cart/add-item", { id, quantity: quantity ?? 1 });
  }
  if (action === "update" && key) {
    return proxyStoreCart("POST", "cart/update-item", { key, quantity: quantity ?? 1 });
  }
  if (action === "remove" && key) {
    return proxyStoreCart("POST", "cart/remove-item", { key });
  }
  if (action === "clear") {
    const cookieStore = await cookies();
    const res = NextResponse.json({ ok: true });
    if (cookieStore.get(CART_TOKEN_COOKIE)) {
      res.cookies.delete(CART_TOKEN_COOKIE);
    }
    return res;
  }

  return NextResponse.json({ error: "Invalid cart action" }, { status: 400 });
}
