import { NextRequest, NextResponse } from "next/server";

const API_BASE =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

export async function GET(
    _request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const res = await fetch(`${API_BASE}/orders/${params.id}/`);
        const data = await res.json();
        return NextResponse.json(data, { status: res.status });
    } catch {
        return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
}
