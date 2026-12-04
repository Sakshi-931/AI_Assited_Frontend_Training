import { cache } from "react";
import {
  formatClockTime,
  formatWorkedMinutes,
  getWeekdayName,
} from "@/lib/format";
import { createClient } from "@/lib/supabase/server";
import type {
  AttendanceStatus,
  AttendanceSummary,
  CompanyPolicy,
  Department,
  Employee,
  EmploymentStatus,
  EmploymentType,
  UpcomingHoliday,
} from "@/types/employee";

const AVATAR_PALETTE = [
  "#1d4ed8",
  "#0f766e",
  "#7c3aed",
  "#b45309",
  "#0369a1",
  "#334155",
  "#4338ca",
  "#15803d",
  "#be123c",
  "#0e7490",
] as const;

export function createFallbackAvatar(
  firstName: string,
  lastName: string,
  seedKey: string
): string {
  const initials =
    `${firstName[0] ?? "E"}${lastName[0] ?? "M"}`.toUpperCase();
  const numericSuffix = Number.parseInt(seedKey.replace(/\D/g, ""), 10);
  const colorIndex = Number.isNaN(numericSuffix)
    ? 0
    : numericSuffix % AVATAR_PALETTE.length;
  const bgColor = AVATAR_PALETTE[colorIndex];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="${initials}"><rect width="96" height="96" rx="48" fill="${bgColor}"/><text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="34" font-weight="600">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface AttendanceRecordRow {
  id: string;
  work_date: string;
  punch_in_at: string | null;
  punch_out_at: string | null;
  worked_minutes: number;
  status: string;
}

interface JoinedEmployeeRow {
  id: string;
  employee_code: string;
  first_name: string;
  last_name: string;
  avatar_url: string | null;
  designation: string;
  joining_date: string;
  employment_type: string;
  reporting_manager: string;
  work_location: string;
  status: string;
  date_of_birth: string;
  gender: string;
  blood_group: string;
  phone: string;
  email: string;
  address: string;
  emergency_contact_name: string;
  emergency_contact_relationship: string;
  emergency_contact_phone: string;
  departments: { name: string } | null;
  attendance_records: AttendanceRecordRow[];
}

const EMPLOYEE_SELECT_QUERY = `
  id,
  employee_code,
  first_name,
  last_name,
  avatar_url,
  designation,
  joining_date,
  employment_type,
  reporting_manager,
  work_location,
  status,
  date_of_birth,
  gender,
  blood_group,
  phone,
  email,
  address,
  emergency_contact_name,
  emergency_contact_relationship,
  emergency_contact_phone,
  departments ( name ),
  attendance_records (
    id,
    work_date,
    punch_in_at,
    punch_out_at,
    worked_minutes,
    status
  )
`;

function computeAttendanceSummary(
  records: AttendanceRecordRow[]
): AttendanceSummary {
  const totalWorkingDays = records.length;
  let presentDays = 0;
  let absentDays = 0;
  let leaveDays = 0;

  for (const record of records) {
    if (
      record.status === "Present" ||
      record.status === "Remote" ||
      record.status === "Half Day"
    ) {
      presentDays += 1;
    } else if (record.status === "Absent") {
      absentDays += 1;
    } else if (record.status === "On Leave") {
      leaveDays += 1;
    }
  }

  const attendancePercentage =
    totalWorkingDays > 0
      ? Math.round((presentDays / totalWorkingDays) * 1000) / 10
      : 0;

  return {
    totalWorkingDays,
    presentDays,
    absentDays,
    leaveDays,
    attendancePercentage,
  };
}

function mapEmployeeRow(row: JoinedEmployeeRow): Employee {
  const fullName = `${row.first_name} ${row.last_name}`.trim();
  const sortedRecords = [...(row.attendance_records ?? [])].sort((a, b) =>
    b.work_date.localeCompare(a.work_date)
  );
  const latestRecord = sortedRecords[0];

  const todayAttendance = latestRecord
    ? {
        date: latestRecord.work_date,
        punchIn: formatClockTime(latestRecord.punch_in_at),
        punchOut: formatClockTime(latestRecord.punch_out_at),
        status: latestRecord.status as AttendanceStatus,
        totalHours: formatWorkedMinutes(
          latestRecord.worked_minutes,
          Boolean(latestRecord.punch_in_at && !latestRecord.punch_out_at)
        ),
      }
    : {
        date: "2026-12-03",
        punchIn: "—",
        punchOut: "—",
        status: "Absent" as AttendanceStatus,
        totalHours: "0h 00m",
      };

  const recentAttendance = sortedRecords
    .filter((record) => record.work_date !== todayAttendance.date)
    .map((record) => ({
      id: record.id,
      date: record.work_date,
      day: getWeekdayName(record.work_date),
      punchIn: formatClockTime(record.punch_in_at),
      punchOut: formatClockTime(record.punch_out_at),
      totalHours: formatWorkedMinutes(record.worked_minutes),
      status: record.status as AttendanceStatus,
    }));

  return {
    id: row.employee_code,
    firstName: row.first_name,
    lastName: row.last_name,
    fullName,
    avatarUrl:
      row.avatar_url ??
      createFallbackAvatar(row.first_name, row.last_name, row.employee_code),
    designation: row.designation,
    department: (row.departments?.name ?? "Engineering") as Department,
    joiningDate: row.joining_date,
    employmentType: row.employment_type as EmploymentType,
    reportingManager: row.reporting_manager,
    workLocation: row.work_location,
    status: row.status as EmploymentStatus,
    dateOfBirth: row.date_of_birth,
    gender: row.gender as Employee["gender"],
    bloodGroup: row.blood_group,
    phone: row.phone,
    email: row.email,
    address: row.address,
    emergencyContact: {
      name: row.emergency_contact_name,
      relationship: row.emergency_contact_relationship,
      phone: row.emergency_contact_phone,
    },
    attendanceSummary: computeAttendanceSummary(sortedRecords),
    todayAttendance,
    recentAttendance,
  };
}

/**
 * Loads ONLY the active employee record and computes attendance metrics
 * directly from attendance_records (no redundant summary table).
 */
export async function fetchActiveEmployeeData(): Promise<{
  employee: Employee | null;
  holidays: UpcomingHoliday[];
}> {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  let employeeRow: JoinedEmployeeRow | null = null;

  if (userId) {
    const { data, error } = await supabase
      .from("employees")
      .select(EMPLOYEE_SELECT_QUERY)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to load employee: ${error.message}`);
    }
    employeeRow = data as unknown as JoinedEmployeeRow | null;
  }

  if (!employeeRow) {
    const { data, error } = await supabase
      .from("employees")
      .select(EMPLOYEE_SELECT_QUERY)
      .eq("employee_code", "EMP-1001")
      .maybeSingle();

    if (error) {
      throw new Error(`Failed to load employee: ${error.message}`);
    }
    employeeRow = data as unknown as JoinedEmployeeRow | null;
  }

  const { data: holidayRows, error: holidaysError } = await supabase
    .from("holidays")
    .select("id, name, holiday_date, holiday_type")
    .order("holiday_date", { ascending: true });

  if (holidaysError) {
    throw new Error(`Failed to load holidays: ${holidaysError.message}`);
  }

  const employee = employeeRow ? mapEmployeeRow(employeeRow) : null;

  const holidays: UpcomingHoliday[] = holidayRows.map((row) => ({
    id: row.id,
    name: row.name,
    date: row.holiday_date,
    day: getWeekdayName(row.holiday_date),
    type: row.holiday_type as UpcomingHoliday["type"],
  }));

  return { employee, holidays };
}

export async function fetchCompanyPolicies(): Promise<CompanyPolicy[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("company_policies")
    .select("id, title, category, summary, details, effective_date, version")
    .order("effective_date", { ascending: false });

  if (error) {
    throw new Error(`Failed to load company policies: ${error.message}`);
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    summary: row.summary,
    details: row.details,
    effectiveDate: row.effective_date,
    version: row.version,
  }));
}

/**
 * Per-request memoized data loaders so RootLayout and Server Pages share
 * a single Supabase query per incoming request.
 */
export const getCachedActiveEmployeeData = cache(fetchActiveEmployeeData);
export const getCachedCompanyPolicies = cache(fetchCompanyPolicies);
