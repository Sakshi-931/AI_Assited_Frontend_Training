import { NextResponse } from "next/server";
import { fetchCompanyPolicies } from "@/lib/supabase/employees";

export async function GET() {
  try {
    const policies = await fetchCompanyPolicies();
    return NextResponse.json({ policies }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch company policies";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
