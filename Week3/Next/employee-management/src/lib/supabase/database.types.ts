export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "17.1";
  };
  public: {
    Tables: {
      attendance_records: {
        Row: {
          created_at: string;
          employee_id: string;
          id: string;
          punch_in: string;
          punch_in_at: string | null;
          punch_out: string;
          punch_out_at: string | null;
          status: string;
          total_hours: string;
          updated_at: string;
          work_date: string;
          worked_minutes: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          employee_id: string;
          id?: string;
          punch_in?: string;
          punch_in_at?: string | null;
          punch_out?: string;
          punch_out_at?: string | null;
          status: string;
          total_hours?: string;
          updated_at?: string;
          work_date: string;
          worked_minutes?: number;
        };
        Update: {
          created_at?: string;
          employee_id?: string;
          id?: string;
          punch_in?: string;
          punch_in_at?: string | null;
          punch_out?: string;
          punch_out_at?: string | null;
          status?: string;
          total_hours?: string;
          updated_at?: string;
          work_date?: string;
          worked_minutes?: number;
        };
        Relationships: [
          {
            foreignKeyName: "attendance_records_employee_id_fkey";
            columns: ["employee_id"];
            isOneToOne: false;
            referencedRelation: "employees";
            referencedColumns: ["id"];
          },
        ];
      };
      company_policies: {
        Row: {
          category: string;
          created_at: string;
          details: string;
          effective_date: string;
          id: string;
          summary: string;
          title: string;
          updated_at: string;
          version: string;
        };
        ComputedFields: never;
        Insert: {
          category: string;
          created_at?: string;
          details: string;
          effective_date: string;
          id?: string;
          summary: string;
          title: string;
          updated_at?: string;
          version?: string;
        };
        Update: {
          category?: string;
          created_at?: string;
          details?: string;
          effective_date?: string;
          id?: string;
          summary?: string;
          title?: string;
          updated_at?: string;
          version?: string;
        };
        Relationships: [];
      };
      departments: {
        Row: {
          created_at: string;
          description: string | null;
          id: string;
          name: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          id?: string;
          name?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      employees: {
        Row: {
          address: string;
          avatar_url: string | null;
          blood_group: string;
          created_at: string;
          date_of_birth: string;
          department_id: string;
          designation: string;
          email: string;
          emergency_contact_name: string;
          emergency_contact_phone: string;
          emergency_contact_relationship: string;
          employee_code: string;
          employment_type: string;
          first_name: string;
          full_name: string;
          gender: string;
          id: string;
          joining_date: string;
          last_name: string;
          phone: string;
          reporting_manager: string;
          status: string;
          updated_at: string;
          user_id: string | null;
          work_location: string;
        };
        ComputedFields: never;
        Insert: {
          address: string;
          avatar_url?: string | null;
          blood_group: string;
          created_at?: string;
          date_of_birth: string;
          department_id: string;
          designation: string;
          email: string;
          emergency_contact_name: string;
          emergency_contact_phone: string;
          emergency_contact_relationship: string;
          employee_code: string;
          employment_type?: string;
          first_name: string;
          full_name: string;
          gender: string;
          id?: string;
          joining_date: string;
          last_name: string;
          phone: string;
          reporting_manager: string;
          status?: string;
          updated_at?: string;
          user_id?: string | null;
          work_location: string;
        };
        Update: {
          address?: string;
          avatar_url?: string | null;
          blood_group?: string;
          created_at?: string;
          date_of_birth?: string;
          department_id?: string;
          designation?: string;
          email?: string;
          emergency_contact_name?: string;
          emergency_contact_phone?: string;
          emergency_contact_relationship?: string;
          employee_code?: string;
          employment_type?: string;
          first_name?: string;
          full_name?: string;
          gender?: string;
          id?: string;
          joining_date?: string;
          last_name?: string;
          phone?: string;
          reporting_manager?: string;
          status?: string;
          updated_at?: string;
          user_id?: string | null;
          work_location?: string;
        };
        Relationships: [
          {
            foreignKeyName: "employees_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
        ];
      };
      holidays: {
        Row: {
          created_at: string;
          holiday_date: string;
          holiday_type: string;
          id: string;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          holiday_date: string;
          holiday_type: string;
          id?: string;
          name: string;
        };
        Update: {
          created_at?: string;
          holiday_date?: string;
          holiday_type?: string;
          id?: string;
          name?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
