import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const slug = searchParams.get("slug");

  if (slug) {
    const product = products.find((p) => p.slug === slug);
    if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(product);
  }

  let result = [...products];
  if (category) result = result.filter((p) => p.category === category);
  if (featured === "true") result = result.filter((p) => p.featured);

  return NextResponse.json(result);
}
