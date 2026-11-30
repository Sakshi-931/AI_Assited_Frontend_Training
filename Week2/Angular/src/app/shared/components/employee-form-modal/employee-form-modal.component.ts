import { Component, ChangeDetectionStrategy, input, output, inject, effect } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    @if (isOpen()) {
      <div class="modal-backdrop" (click)="onBackdropClick($event)">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-header">
            <div>
              <h2 id="modal-title" class="modal-title">
                {{ mode() === 'edit' ? 'Edit Employee Information' : 'Add New Employee' }}
              </h2>
              <p class="modal-subtitle">
                {{ mode() === 'edit' ? 'Update personal details and official employee record' : 'Fill in the information to register a new employee' }}
              </p>
            </div>
            <button type="button" class="close-btn" (click)="close.emit()" aria-label="Close dialog">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="modal-form" novalidate>
            <div class="form-grid">
              <!-- Full Name -->
              <div class="form-group">
                <label for="emp-name" class="form-label">Full Name <span class="required">*</span></label>
                <input
                  id="emp-name"
                  type="text"
                  formControlName="name"
                  placeholder="e.g. Sakshi Khankar"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('name')" />
                @if (isFieldInvalid('name')) {
                  <span class="error-text">{{ getFieldError('name') }}</span>
                }
              </div>

              <!-- Role / Designation -->
              <div class="form-group">
                <label for="emp-role" class="form-label">Designation <span class="required">*</span></label>
                <input
                  id="emp-role"
                  type="text"
                  formControlName="role"
                  placeholder="e.g. Frontend Developer"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('role')" />
                @if (isFieldInvalid('role')) {
                  <span class="error-text">{{ getFieldError('role') }}</span>
                }
              </div>

              <!-- Email -->
              <div class="form-group">
                <label for="emp-email" class="form-label">Email Address <span class="required">*</span></label>
                <input
                  id="emp-email"
                  type="email"
                  formControlName="email"
                  placeholder="name@edusphere.com"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('email')" />
                @if (isFieldInvalid('email')) {
                  <span class="error-text">{{ getFieldError('email') }}</span>
                }
              </div>

              <!-- Phone -->
              <div class="form-group">
                <label for="emp-phone" class="form-label">Contact Number <span class="required">*</span></label>
                <input
                  id="emp-phone"
                  type="tel"
                  formControlName="phone"
                  placeholder="+91 98765 43210"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('phone')" />
                @if (isFieldInvalid('phone')) {
                  <span class="error-text">{{ getFieldError('phone') }}</span>
                }
              </div>

              <!-- Gender -->
              <div class="form-group">
                <label for="emp-gender" class="form-label">Gender <span class="required">*</span></label>
                <select
                  id="emp-gender"
                  formControlName="gender"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('gender')">
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-Binary">Non-Binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
                @if (isFieldInvalid('gender')) {
                  <span class="error-text">{{ getFieldError('gender') }}</span>
                }
              </div>

              <!-- Blood Group -->
              <div class="form-group">
                <label for="emp-blood" class="form-label">Blood Group <span class="required">*</span></label>
                <select
                  id="emp-blood"
                  formControlName="bloodGroup"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('bloodGroup')">
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
                @if (isFieldInvalid('bloodGroup')) {
                  <span class="error-text">{{ getFieldError('bloodGroup') }}</span>
                }
              </div>

              <!-- Date of Birth -->
              <div class="form-group">
                <label for="emp-dob" class="form-label">Date of Birth <span class="required">*</span></label>
                <input
                  id="emp-dob"
                  type="date"
                  formControlName="dob"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('dob')" />
                @if (isFieldInvalid('dob')) {
                  <span class="error-text">{{ getFieldError('dob') }}</span>
                }
              </div>

              <!-- Residential Address -->
              <div class="form-group full-width">
                <label for="emp-address" class="form-label">Residential Address <span class="required">*</span></label>
                <textarea
                  id="emp-address"
                  rows="2"
                  formControlName="address"
                  placeholder="Enter full address"
                  class="form-control textarea"
                  [class.is-invalid]="isFieldInvalid('address')"></textarea>
                @if (isFieldInvalid('address')) {
                  <span class="error-text">{{ getFieldError('address') }}</span>
                }
              </div>
            </div>

            <!-- Modal Footer Actions -->
            <div class="modal-footer">
              <button
                type="button"
                class="btn-secondary"
                (click)="close.emit()"
                [disabled]="isSubmitting()">
                Cancel
              </button>
              <button
                type="submit"
                class="btn-primary"
                [disabled]="form.invalid || isSubmitting()">
                @if (isSubmitting()) {
                  <span class="btn-spinner" aria-hidden="true"></span>
                  <span>Saving...</span>
                } @else {
                  <span>{{ mode() === 'edit' ? 'Save Changes' : 'Register Employee' }}</span>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background-color: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
      animation: fadeIn 0.15s ease-out;
    }
    .modal-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      width: 100%;
      max-width: 650px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: var(--shadow-lg);
      display: flex;
      flex-direction: column;
      animation: slideUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .modal-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid var(--color-border-subtle);
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
    }
    .modal-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--color-text-main);
      line-height: 1.2;
    }
    .modal-subtitle {
      font-size: 0.8125rem;
      color: var(--color-text-secondary);
      margin-top: 0.25rem;
    }
    .close-btn {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text-light);
      transition: background-color var(--transition-fast), color var(--transition-fast);
    }
    .close-btn:hover {
      background-color: var(--color-border-subtle);
      color: var(--color-text-main);
    }
    .close-btn svg {
      width: 18px;
      height: 18px;
    }
    .modal-form {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }
    .form-group.full-width {
      grid-column: 1 / -1;
    }
    .form-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--color-text-main);
    }
    .required {
      color: var(--color-status-absent-text);
    }
    .form-control {
      width: 100%;
      padding: 0.625rem 0.875rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background-color: var(--color-bg-card);
      color: var(--color-text-main);
      font-size: 0.875rem;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
      outline: none;
    }
    .form-control:focus {
      border-color: var(--color-primary-light);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
    }
    .form-control.is-invalid {
      border-color: #ef4444;
      background-color: #fef2f2;
    }
    .textarea {
      resize: vertical;
      font-family: inherit;
    }
    .error-text {
      font-size: 0.75rem;
      color: #dc2626;
      font-weight: 500;
      animation: fadeIn 0.15s ease-in;
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border-subtle);
    }
    .btn-secondary {
      padding: 0.625rem 1.25rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background-color: transparent;
      color: var(--color-text-main);
      font-size: 0.875rem;
      font-weight: 600;
      transition: background-color var(--transition-fast);
    }
    .btn-secondary:hover:not(:disabled) {
      background-color: var(--color-border-subtle);
    }
    .btn-primary {
      padding: 0.625rem 1.5rem;
      border-radius: var(--radius-md);
      background-color: var(--color-primary);
      color: var(--color-text-inverse);
      font-size: 0.875rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      transition: background-color var(--transition-fast), transform var(--transition-fast);
    }
    .btn-primary:hover:not(:disabled) {
      background-color: var(--color-primary-hover);
    }
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .btn-spinner {
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: #ffffff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 640px) {
      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeFormModalComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly isOpen = input<boolean>(false);
  readonly employee = input<Employee | null>(null);
  readonly mode = input<'edit' | 'add'>('edit');
  readonly isSubmitting = input<boolean>(false);

  readonly save = output<Partial<Employee>>();
  readonly close = output<void>();

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    role: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^(\+91\s?)?[0-9]{10}$|^(\+?[0-9\s-]{10,15})$/)]],
    gender: ['Female' as Employee['gender'], [Validators.required]],
    bloodGroup: ['O+', [Validators.required]],
    dob: ['1999-05-14', [Validators.required]],
    address: ['', [Validators.required, Validators.minLength(5)]],
  });

  constructor() {
    effect(() => {
      const emp = this.employee();
      if (emp) {
        this.form.patchValue({
          name: emp.name,
          role: emp.role,
          email: emp.email,
          phone: emp.phone,
          gender: emp.gender,
          bloodGroup: emp.bloodGroup,
          dob: emp.dob,
          address: emp.address,
        });
      } else {
        this.form.reset({
          name: '',
          role: '',
          email: '',
          phone: '',
          gender: 'Female',
          bloodGroup: 'O+',
          dob: '',
          address: '',
        });
      }
    });
  }

  isFieldInvalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.dirty || control.touched);
  }

  getFieldError(name: keyof typeof this.form.controls): string {
    const control = this.form.controls[name];
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('minlength')) return `Minimum length is ${control.errors?.['minlength'].requiredLength} characters.`;
    if (control.hasError('email')) return 'Please enter a valid email address.';
    if (control.hasError('pattern')) return 'Please enter a valid phone number (10 digits).';
    return 'Invalid value.';
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close.emit();
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.save.emit(this.form.getRawValue());
    } else {
      this.form.markAllAsTouched();
    }
  }
}
