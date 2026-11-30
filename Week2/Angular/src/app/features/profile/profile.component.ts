import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from '@angular/core';
import { EmployeeService } from '../../core/services/employee.service';
import { AuthService } from '../../core/services/auth.service';
import { Employee, EmergencyContact, FamilyMember } from '../../core/models/employee.model';
import { PersonalDetailsComponent } from './components/personal-details.component';
import { EmergencyContactComponent } from './components/emergency-contact.component';
import { FamilyInfoComponent } from './components/family-info.component';
import { LoadingStateComponent } from '../../shared/components/loading-state.component';
import { ErrorStateComponent } from '../../shared/components/error-state.component';
import { EmployeeFormModalComponent } from '../../shared/components/employee-form-modal/employee-form-modal.component';
import { ContactFormModalComponent } from '../../shared/components/contact-form-modal/contact-form-modal.component';
import { FamilyFormModalComponent } from '../../shared/components/family-form-modal/family-form-modal.component';
import { FeedbackToastComponent, FeedbackMessage } from '../../shared/components/feedback-toast/feedback-toast.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    PersonalDetailsComponent,
    EmergencyContactComponent,
    FamilyInfoComponent,
    LoadingStateComponent,
    ErrorStateComponent,
    EmployeeFormModalComponent,
    ContactFormModalComponent,
    FamilyFormModalComponent,
    FeedbackToastComponent,
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent implements OnInit {
  protected readonly employeeService = inject(EmployeeService);
  protected readonly authService = inject(AuthService);

  readonly employee = this.employeeService.employee;
  readonly emergencyContacts = this.employeeService.emergencyContacts;
  readonly familyInfo = this.employeeService.familyInfo;
  readonly isLoading = this.employeeService.loading;
  readonly errorMessage = this.employeeService.error;

  // Modal interaction signals
  readonly isEmployeeModalOpen = signal<boolean>(false);
  readonly isContactModalOpen = signal<boolean>(false);
  readonly selectedContact = signal<EmergencyContact | null>(null);
  readonly isFamilyModalOpen = signal<boolean>(false);
  readonly selectedMember = signal<FamilyMember | null>(null);
  readonly isSubmitting = signal<boolean>(false);
  readonly feedback = signal<FeedbackMessage | null>(null);

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    const empId = this.authService.currentUser()?.employeeId || 'EMP001';
    this.employeeService.loadFullProfile(empId);
  }

  // --- Employee Edit Handlers ---
  handleOpenEditEmployee(): void {
    this.isEmployeeModalOpen.set(true);
  }

  handleCloseEmployeeModal(): void {
    this.isEmployeeModalOpen.set(false);
  }

  handleSaveEmployee(patch: Partial<Employee>): void {
    const emp = this.employee();
    if (!emp) return;

    this.isSubmitting.set(true);
    this.employeeService.updateEmployee(emp.id, patch).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.isEmployeeModalOpen.set(false);
        this.feedback.set({
          type: 'success',
          text: 'Personal details updated successfully!',
        });
      },
      error: () => {
        this.isSubmitting.set(false);
        this.feedback.set({
          type: 'error',
          text: 'Failed to update personal details. Please verify backend connection.',
        });
      },
    });
  }

  // --- Emergency Contact Handlers ---
  handleOpenAddContact(): void {
    this.selectedContact.set(null);
    this.isContactModalOpen.set(true);
  }

  handleOpenEditContact(contact: EmergencyContact): void {
    this.selectedContact.set(contact);
    this.isContactModalOpen.set(true);
  }

  handleCloseContactModal(): void {
    this.isContactModalOpen.set(false);
    this.selectedContact.set(null);
  }

  handleSaveContact(data: Omit<EmergencyContact, 'id' | 'isDeleted' | 'deletedAt'> & { id?: string }): void {
    this.isSubmitting.set(true);
    const empId = this.authService.currentUser()?.employeeId || 'EMP001';

    if (data.id) {
      // Edit existing
      this.employeeService.updateEmergencyContact(data.id, data).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isContactModalOpen.set(false);
          this.feedback.set({
            type: 'success',
            text: 'Emergency contact updated successfully!',
          });
        },
        error: () => {
          this.isSubmitting.set(false);
          this.feedback.set({
            type: 'error',
            text: 'Failed to update emergency contact.',
          });
        },
      });
    } else {
      // Add new
      this.employeeService.addEmergencyContact({ ...data, employeeId: empId }).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isContactModalOpen.set(false);
          this.feedback.set({
            type: 'success',
            text: 'New emergency contact added successfully!',
          });
        },
        error: () => {
          this.isSubmitting.set(false);
          this.feedback.set({
            type: 'error',
            text: 'Failed to add emergency contact.',
          });
        },
      });
    }
  }

  handleDeleteContact(contactId: string): void {
    if (confirm('Are you sure you want to remove this emergency contact?')) {
      this.employeeService.softDeleteEmergencyContact(contactId).subscribe({
        next: () => {
          this.feedback.set({
            type: 'info',
            text: 'Emergency contact removed (soft deleted).',
          });
        },
        error: () => {
          this.feedback.set({
            type: 'error',
            text: 'Failed to remove contact.',
          });
        },
      });
    }
  }

  // --- Family Member Handlers ---
  handleOpenAddFamily(): void {
    this.selectedMember.set(null);
    this.isFamilyModalOpen.set(true);
  }

  handleOpenEditFamily(member: FamilyMember): void {
    this.selectedMember.set(member);
    this.isFamilyModalOpen.set(true);
  }

  handleCloseFamilyModal(): void {
    this.isFamilyModalOpen.set(false);
    this.selectedMember.set(null);
  }

  handleSaveFamily(data: Omit<FamilyMember, 'id' | 'isDeleted' | 'deletedAt'> & { id?: string }): void {
    this.isSubmitting.set(true);
    const empId = this.authService.currentUser()?.employeeId || 'EMP001';

    if (data.id) {
      // Edit existing
      this.employeeService.updateFamilyMember(data.id, data).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isFamilyModalOpen.set(false);
          this.feedback.set({
            type: 'success',
            text: 'Family member updated successfully!',
          });
        },
        error: () => {
          this.isSubmitting.set(false);
          this.feedback.set({
            type: 'error',
            text: 'Failed to update family member.',
          });
        },
      });
    } else {
      // Add new
      this.employeeService.addFamilyMember({ ...data, employeeId: empId }).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.isFamilyModalOpen.set(false);
          this.feedback.set({
            type: 'success',
            text: 'New family member added successfully!',
          });
        },
        error: () => {
          this.isSubmitting.set(false);
          this.feedback.set({
            type: 'error',
            text: 'Failed to add family member.',
          });
        },
      });
    }
  }

  handleDeleteFamily(memberId: string): void {
    if (confirm('Are you sure you want to remove this family member record?')) {
      this.employeeService.softDeleteFamilyMember(memberId).subscribe({
        next: () => {
          this.feedback.set({
            type: 'info',
            text: 'Family member removed (soft deleted).',
          });
        },
        error: () => {
          this.feedback.set({
            type: 'error',
            text: 'Failed to remove family member.',
          });
        },
      });
    }
  }

  handleDismissFeedback(): void {
    this.feedback.set(null);
  }
}
