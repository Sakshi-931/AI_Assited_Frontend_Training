import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmployeeFormModalComponent } from './employee-form-modal.component';

describe('EmployeeFormModalComponent', () => {
  let component: EmployeeFormModalComponent;
  let fixture: ComponentFixture<EmployeeFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeFormModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the employee form modal component', () => {
    expect(component).toBeTruthy();
  });

  it('should validate required fields', () => {
    component.form.patchValue({
      name: '',
      email: '',
      phone: '',
    });
    expect(component.form.valid).toBeFalsy();
    expect(component.form.get('name')?.hasError('required')).toBeTruthy();
    expect(component.form.get('email')?.hasError('required')).toBeTruthy();
  });

  it('should validate email format', () => {
    component.form.patchValue({ email: 'not-an-email' });
    expect(component.form.get('email')?.hasError('email')).toBeTruthy();

    component.form.patchValue({ email: 'valid@edusphere.com' });
    expect(component.form.get('email')?.hasError('email')).toBeFalsy();
  });

  it('should validate phone pattern', () => {
    component.form.patchValue({ phone: '123' });
    expect(component.form.get('phone')?.hasError('pattern')).toBeTruthy();

    component.form.patchValue({ phone: '+91 98765 43210' });
    expect(component.form.get('phone')?.hasError('pattern')).toBeFalsy();
  });

  it('should emit save with form values when valid', () => {
    let savedData: any = null;
    component.save.subscribe((data) => {
      savedData = data;
    });

    component.form.setValue({
      name: 'Sakshi Khankar',
      role: 'Frontend Developer',
      email: 'sakshi.khankar@edusphere.com',
      phone: '+91 98765 43210',
      gender: 'Female',
      bloodGroup: 'O+',
      dob: '1999-05-14',
      address: 'Tech Park Residency, Hinjawadi Phase 1, Pune',
    });

    component.onSubmit();
    expect(savedData).toBeTruthy();
    expect(savedData.name).toBe('Sakshi Khankar');
    expect(savedData.role).toBe('Frontend Developer');
  });
});
