import { NextResponse } from "next/server";
import { mockDigest } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(mockDigest);
}
