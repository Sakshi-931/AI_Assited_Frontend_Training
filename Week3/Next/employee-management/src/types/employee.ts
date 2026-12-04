export type Department =
  | "Engineering"
  | "Human Resources"
  | "Product"
  | "Design"
  | "Finance"
  | "Operations"
  | "Marketing";

export type EmploymentStatus = "Active" | "On Leave" | "Probation" | "Inactive";

export type EmploymentType = "Full-Time" | "Part-Time" | "Contract";

export type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Half Day"
  | "On Leave"
  | "Remote";

export type UserRole = "admin" | "hr" | "manager" | "employee";

export interface UserProfile {
  id: string;
  fullName: string;
  role: UserRole;
  email: string;
}

export interface AttendanceSummary {
  totalWorkingDays: number;
  presentDays: number;
  absentDays: number;
  leaveDays: number;
  attendancePercentage: number;
}

export interface TodayAttendance {
  date: string;
  punchIn: string;
  punchOut: string;
  status: AttendanceStatus;
  totalHours: string;
}

export interface RecentAttendanceRecord {
  id: string;
  date: string;
  day: string;
  punchIn: string;
  punchOut: string;
  totalHours: string;
  status: AttendanceStatus;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface UpcomingHoliday {
  id: string;
  name: string;
  date: string;
  day: string;
  type: "Public Holiday" | "Company Holiday";
}

export interface CompanyPolicy {
  id: string;
  title: string;
  category: string;
  summary: string;
  details: string;
  effectiveDate: string;
  version: string;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatarUrl: string;
  designation: string;
  department: Department;
  joiningDate: string;
  employmentType: EmploymentType;
  reportingManager: string;
  workLocation: string;
  status: EmploymentStatus;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Non-Binary";
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: EmergencyContact;
  attendanceSummary: AttendanceSummary;
  todayAttendance: TodayAttendance;
  recentAttendance: RecentAttendanceRecord[];
}
