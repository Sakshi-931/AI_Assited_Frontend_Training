import { Component, ChangeDetectionStrategy, inject, OnInit, computed, signal } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { AttendanceService } from '../../core/services/attendance.service';
import { AuthService } from '../../core/services/auth.service';
import { Employee } from '../../core/models/employee.model';
import { EmployeeCardComponent } from './components/employee-card.component';
import { PunchCardComponent } from './components/punch-card.component';
import { LoadingStateComponent } from '../../shared/components/loading-state.component';
import { ErrorStateComponent } from '../../shared/components/error-state.component';
import { EmployeeFormModalComponent } from '../../shared/components/employee-form-modal/employee-form-modal.component';
import { FeedbackToastComponent, FeedbackMessage } from '../../shared/components/feedback-toast/feedback-toast.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    EmployeeCardComponent,
    PunchCardComponent,
    LoadingStateComponent,
    ErrorStateComponent,
    EmployeeFormModalComponent,
    FeedbackToastComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly attendanceService = inject(AttendanceService);
  private readonly authService = inject(AuthService);

  // Readonly signals exposed to template
  readonly employee = this.employeeService.employee;
  readonly todayPunch = this.attendanceService.todayPunch;

  // Local interaction signals
  readonly isEditModalOpen = signal<boolean>(false);
  readonly isSaving = signal<boolean>(false);
  readonly feedback = signal<FeedbackMessage | null>(null);

  // Combined loading and error signals
  readonly isLoading = computed(
    () => this.employeeService.loading() || this.attendanceService.loading()
  );

  readonly errorMessage = computed(
    () => this.employeeService.error() || this.attendanceService.error()
  );

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    const empId = this.authService.currentUser()?.employeeId || 'EMP001';
    this.employeeService.loadEmployee(empId);
    this.attendanceService.loadAttendance(empId);
  }

  handleTogglePunch(): void {
    const empId = this.authService.currentUser()?.employeeId || 'EMP001';
    this.attendanceService.togglePunch(empId);
  }

  handleOpenEdit(): void {
    this.isEditModalOpen.set(true);
  }

  handleCloseEdit(): void {
    this.isEditModalOpen.set(false);
  }

  handleSaveEmployee(patch: Partial<Employee>): void {
    const emp = this.employee();
    if (!emp) return;

    this.isSaving.set(true);
    this.employeeService.updateEmployee(emp.id, patch).subscribe({
      next: () => {
        this.isSaving.set(false);
        this.isEditModalOpen.set(false);
        this.feedback.set({
          type: 'success',
          text: 'Employee information updated successfully!',
        });
      },
      error: () => {
        this.isSaving.set(false);
        this.feedback.set({
          type: 'error',
          text: 'Failed to update employee details. Please verify backend connection.',
        });
      },
    });
  }

  handleDismissFeedback(): void {
    this.feedback.set(null);
  }
}
