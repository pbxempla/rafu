import { NextResponse } from "next/server";
import { fetchCustomerOrders } from "@/lib/wc";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email")?.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const orders = await fetchCustomerOrders(email);
  return NextResponse.json({ orders });
}
