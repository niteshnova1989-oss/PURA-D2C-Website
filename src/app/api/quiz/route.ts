import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { answers } = await req.json();

  const skinType = answers.skin_type || "normal";
  const primaryConcern = answers.concern_primary || "dryness";
  const secondaryConcern = answers.concern_secondary !== "none" ? answers.concern_secondary : null;
  const routineComplexity = answers.routine_complexity || "moderate";

  // Fetch matching products from DB
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      OR: [
        { skinTypes: { has: skinType } },
        { concerns: { has: primaryConcern } },
        ...(secondaryConcern ? [{ concerns: { has: secondaryConcern } }] : []),
      ],
    },
    orderBy: { rating: "desc" },
    take: 6,
  });

  const productList = products.map((p) => `- ${p.name} (${p.category}, ₹${p.price})`).join("\n");

  // Claude AI analysis
  let aiSummary = "";
  try {
    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content: `You are a skincare expert for PURA, an organic skincare brand.
A customer completed a skin quiz with these results:
- Skin type: ${skinType}
- Primary concern: ${primaryConcern}
- Secondary concern: ${secondaryConcern || "none"}
- Preferred routine: ${routineComplexity}

Available products that match:
${productList}

Write a brief, warm, personalised skin analysis (3-4 sentences max). Mention their skin type, key concerns, and 1-2 specific product recommendations by name. Be encouraging and natural, not clinical. No bullet points.`,
        },
      ],
    });
    aiSummary = (message.content[0] as { type: string; text: string }).text;
  } catch {
    aiSummary = `Based on your ${skinType} skin with ${primaryConcern} concerns, we've curated a personalised routine just for you. These products are formulated with clean, plant-based ingredients to address your specific needs.`;
  }

  // Save result if user is logged in
  const session = await auth();
  if (session?.user?.id) {
    await prisma.quizResult.upsert({
      where: { userId: session.user.id },
      update: {
        answers,
        skinType,
        concerns: [primaryConcern, ...(secondaryConcern ? [secondaryConcern] : [])],
        recommendations: products.map((p) => p.id),
        aiSummary,
      },
      create: {
        userId: session.user.id,
        answers,
        skinType,
        concerns: [primaryConcern, ...(secondaryConcern ? [secondaryConcern] : [])],
        recommendations: products.map((p) => p.id),
        aiSummary,
      },
    });
  }

  return NextResponse.json({
    success: true,
    data: {
      skinType,
      concerns: [primaryConcern, ...(secondaryConcern ? [secondaryConcern] : [])],
      aiSummary,
      products: products.map((p) => ({
        ...p,
        price: Number(p.price),
        comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
        rating: Number(p.rating),
      })),
    },
  });
}
