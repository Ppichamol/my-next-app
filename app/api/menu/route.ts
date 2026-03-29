import { NextRequest, NextResponse } from "next/server";
import { getMenuItemsByCategory } from "@/lib/data/menu";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  if (!category) {
    return NextResponse.json(
      { error: "Missing category" },
      { status: 400 }
    );
  }

  try {
    const items = await getMenuItemsByCategory(category);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch menu items" },
      { status: 500 }
    );
  }
}