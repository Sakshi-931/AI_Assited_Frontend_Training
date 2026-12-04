import { NextResponse } from "next/server";
import { fetchActiveEmployeeData } from "@/lib/supabase/employees";

export async function GET() {
  try {
    const data = await fetchActiveEmployeeData();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch employee data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
