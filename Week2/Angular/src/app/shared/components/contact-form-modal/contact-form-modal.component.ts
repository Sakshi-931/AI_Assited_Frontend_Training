import { Component, ChangeDetectionStrategy, input, output, inject, effect } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmergencyContact } from '../../../core/models/employee.model';

@Component({
  selector: 'app-contact-form-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    @if (isOpen()) {
      <div class="modal-backdrop" (click)="onBackdropClick($event)">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <div class="modal-header">
            <div>
              <h2 id="contact-modal-title" class="modal-title">
                {{ contact() ? 'Edit Emergency Contact' : 'Add Emergency Contact' }}
              </h2>
              <p class="modal-subtitle">Designated primary contacts in case of urgent situations</p>
            </div>
            <button type="button" class="close-btn" (click)="close.emit()" aria-label="Close dialog">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <form [formGroup]="form" (ngSubmit)="onSubmit()" class="modal-form" novalidate>
            <div class="form-group">
              <label for="contact-name" class="form-label">Contact Name <span class="required">*</span></label>
              <input
                id="contact-name"
                type="text"
                formControlName="name"
                placeholder="e.g. Vilas Khankar"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('name')" />
              @if (isFieldInvalid('name')) {
                <span class="error-text">Contact name is required (min 2 characters).</span>
              }
            </div>

            <div class="form-group">
              <label for="contact-rel" class="form-label">Relationship <span class="required">*</span></label>
              <input
                id="contact-rel"
                type="text"
                formControlName="relationship"
                placeholder="e.g. Father, Mother, Spouse, Sibling"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('relationship')" />
              @if (isFieldInvalid('relationship')) {
                <span class="error-text">Relationship is required.</span>
              }
            </div>

            <div class="form-group">
              <label for="contact-phone" class="form-label">Phone Number <span class="required">*</span></label>
              <input
                id="contact-phone"
                type="tel"
                formControlName="phone"
                placeholder="+91 98765 00001"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('phone')" />
              @if (isFieldInvalid('phone')) {
                <span class="error-text">Please enter a valid contact number.</span>
              }
            </div>

            <div class="form-group">
              <label for="contact-address" class="form-label">Address (Optional)</label>
              <input
                id="contact-address"
                type="text"
                formControlName="address"
                placeholder="e.g. Same as permanent residence"
                class="form-control" />
            </div>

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
                  <span>{{ contact() ? 'Update Contact' : 'Add Contact' }}</span>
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
      max-width: 480px;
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
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--color-text-main);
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
      transition: background-color var(--transition-fast);
    }
    .close-btn:hover {
      background-color: var(--color-border-subtle);
      color: var(--color-text-main);
    }
    .close-btn svg { width: 18px; height: 18px; }
    .modal-form {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.125rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }
    .form-label {
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--color-text-main);
    }
    .required { color: var(--color-status-absent-text); }
    .form-control {
      width: 100%;
      padding: 0.625rem 0.875rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background-color: var(--color-bg-card);
      color: var(--color-text-main);
      font-size: 0.875rem;
      outline: none;
      transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
    }
    .form-control:focus {
      border-color: var(--color-primary-light);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
    }
    .form-control.is-invalid {
      border-color: #ef4444;
      background-color: #fef2f2;
    }
    .error-text {
      font-size: 0.75rem;
      color: #dc2626;
      font-weight: 500;
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--color-border-subtle);
    }
    .btn-secondary {
      padding: 0.5rem 1.125rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background-color: transparent;
      color: var(--color-text-main);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .btn-secondary:hover:not(:disabled) {
      background-color: var(--color-border-subtle);
    }
    .btn-primary {
      padding: 0.5rem 1.25rem;
      border-radius: var(--radius-md);
      background-color: var(--color-primary);
      color: var(--color-text-inverse);
      font-size: 0.875rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-primary:hover:not(:disabled) {
      background-color: var(--color-primary-hover);
    }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-spinner {
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: #ffffff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormModalComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly isOpen = input<boolean>(false);
  readonly contact = input<EmergencyContact | null>(null);
  readonly isSubmitting = input<boolean>(false);

  readonly save = output<Omit<EmergencyContact, 'id' | 'isDeleted' | 'deletedAt'> & { id?: string }>();
  readonly close = output<void>();

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    relationship: ['', [Validators.required]],
    phone: ['', [Validators.required, Validators.pattern(/^(\+91\s?)?[0-9]{10}$|^(\+?[0-9\s-]{10,15})$/)]],
    address: [''],
  });

  constructor() {
    effect(() => {
      const c = this.contact();
      if (c) {
        this.form.patchValue({
          name: c.name,
          relationship: c.relationship,
          phone: c.phone,
          address: c.address || '',
        });
      } else {
        this.form.reset({
          name: '',
          relationship: '',
          phone: '',
          address: '',
        });
      }
    });
  }

  isFieldInvalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.dirty || control.touched);
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close.emit();
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      const raw = this.form.getRawValue();
      const existing = this.contact();
      this.save.emit({
        ...(existing ? { id: existing.id } : {}),
        employeeId: existing ? existing.employeeId : 'EMP001',
        name: raw.name,
        relationship: raw.relationship,
        phone: raw.phone,
        address: raw.address,
      });
    } else {
      this.form.markAllAsTouched();
    }
  }
}
