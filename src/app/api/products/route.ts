import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const skinType = searchParams.get("skinType");
  const concern = searchParams.get("concern");
  const sort = searchParams.get("sort") || "rating";
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = { isActive: true };
  if (category && category !== "all" && category !== "bestsellers") where.category = category;
  if (skinType) where.skinTypes = { has: skinType };
  if (concern) where.concerns = { has: concern };
  if (search) where.name = { contains: search, mode: "insensitive" };
  if (category === "bestsellers") where.isFeatured = true;

  const orderBy =
    sort === "price-asc" ? { price: "asc" as const } :
    sort === "price-desc" ? { price: "desc" as const } :
    sort === "newest" ? { createdAt: "desc" as const } :
    { rating: "desc" as const };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return NextResponse.json({
    success: true,
    data: products.map((p) => ({
      ...p,
      price: Number(p.price),
      comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
      rating: Number(p.rating),
    })),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}
