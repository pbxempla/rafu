import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createWcOrder, WP_URL } from "@/lib/wc";

type CheckoutBody = {
  billing: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address_1: string;
    address_2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  paymentMethod: string;
  items: { productId: number; qty: number; size?: string; colour?: string }[];
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CheckoutBody;
    const cookieStore = await cookies();
    const cartToken = cookieStore.get("wc_cart_token")?.value;
    const nonce = cookieStore.get("wc_nonce")?.value;

    const paymentMethod = body.paymentMethod === "cod" ? "cod" : "razorpay";
    const paymentTitle = paymentMethod === "cod" ? "Cash on delivery" : "Razorpay";

    // Try WooCommerce Store API checkout first when a Store API Cart-Token is active
    if (cartToken && nonce) {
      const storeRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cart-Token": cartToken,
          Nonce: nonce,
        },
        body: JSON.stringify({
          billing_address: body.billing,
          shipping_address: body.billing,
          payment_method: paymentMethod,
        }),
        cache: "no-store",
      });

      if (storeRes.ok) {
        const storeData = (await storeRes.json()) as {
          order_id?: number;
          order_number?: string;
          status?: string;
          payment_result?: { redirect_url?: string };
        };
        const res = NextResponse.json({
          orderId: storeData.order_id,
          orderNumber: storeData.order_number ?? String(storeData.order_id ?? ""),
          status: storeData.status ?? "pending",
          redirectUrl: storeData.payment_result?.redirect_url ?? null,
        });
        res.cookies.delete("wc_cart_token");
        return res;
      }
    }

    // Fallback: create order directly via WooCommerce REST v3
    const order = await createWcOrder({
      payment_method: paymentMethod,
      payment_method_title: paymentTitle,
      set_paid: false,
      billing: body.billing,
      shipping: body.billing,
      line_items: body.items.map((item) => ({
        product_id: item.productId,
        quantity: item.qty,
        meta_data: [
          ...(item.size ? [{ key: "Size", value: item.size }] : []),
          ...(item.colour ? [{ key: "Colour", value: item.colour }] : []),
        ],
      })),
    });

    const res = NextResponse.json({
      orderId: order.id,
      orderNumber: order.number,
      status: order.status,
      redirectUrl: null,
    });
    res.cookies.delete("wc_cart_token");
    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to submit order";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
