import { NextResponse } from "next/server";
import { fetchActiveEmployeeData } from "@/lib/supabase/employees";

export async function GET() {
  try {
    const { employee } = await fetchActiveEmployeeData();

    if (!employee) {
      return NextResponse.json(
        {
          employee: null,
          summary: null,
          todayAttendance: null,
          records: [],
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        employee: {
          id: employee.id,
          fullName: employee.fullName,
          designation: employee.designation,
          department: employee.department,
        },
        summary: employee.attendanceSummary,
        todayAttendance: employee.todayAttendance,
        records: employee.recentAttendance,
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to fetch attendance data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
