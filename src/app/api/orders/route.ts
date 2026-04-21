import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  const { items, shippingAddress, subtotal, shipping, tax, total } = await req.json();

  const order = await prisma.order.create({
    data: {
      userId: session.user.id,
      subtotal,
      shipping,
      tax,
      total,
      shippingAddress,
      status: "PROCESSING",
      paymentMethod: "simulated",
      paymentStatus: "paid",
      orderItems: {
        create: items.map((item: { productId: string; name: string; price: number; quantity: number; image?: string }) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
      },
    },
    include: { orderItems: true },
  });

  // Clear cart items from DB for this user (if synced)
  await prisma.cartItem.deleteMany({ where: { userId: session.user.id } });

  return NextResponse.json({ success: true, data: order }, { status: 201 });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { orderItems: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    success: true,
    data: orders.map((o) => ({
      ...o,
      subtotal: Number(o.subtotal),
      shipping: Number(o.shipping),
      tax: Number(o.tax),
      total: Number(o.total),
      orderItems: o.orderItems.map((i) => ({ ...i, price: Number(i.price) })),
    })),
  });
}
