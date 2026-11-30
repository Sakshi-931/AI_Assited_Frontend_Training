import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee, EmergencyContact, FamilyMember } from '../models/employee.model';
import { environment } from '../../../environments/environment';
import { catchError, finalize, of, tap, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  // Internal writable signals initialized clean
  private readonly _employee = signal<Employee | null>(null);
  private readonly _emergencyContacts = signal<EmergencyContact[]>([]);
  private readonly _familyInfo = signal<FamilyMember[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  // Readonly signals exposed to consuming components
  readonly employee = this._employee.asReadonly();
  readonly emergencyContacts = this._emergencyContacts.asReadonly();
  readonly familyInfo = this._familyInfo.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  /**
   * Load main profile of the logged-in employee
   */
  loadEmployee(id: string = 'EMP001'): void {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<Employee>(`${this.baseUrl}/employees/${id}`).pipe(
      catchError(() => {
        this._error.set('Failed to load employee profile. Please ensure json-server is running.');
        return of(null);
      }),
      finalize(() => this._loading.set(false))
    ).subscribe((data) => {
      if (data && !data.isDeleted) {
        this._employee.set(data);
      }
    });
  }

  /**
   * Update employee profile details via HTTP PATCH
   */
  updateEmployee(id: string, patch: Partial<Employee>): Observable<Employee> {
    this._loading.set(true);
    return this.http.patch<Employee>(`${this.baseUrl}/employees/${id}`, patch).pipe(
      tap((updated) => {
        this._employee.update((current) => (current ? { ...current, ...updated } : updated));
      }),
      finalize(() => this._loading.set(false))
    );
  }

  /**
   * Create a new employee profile via HTTP POST
   */
  createEmployee(employee: Employee): Observable<Employee> {
    this._loading.set(true);
    return this.http.post<Employee>(`${this.baseUrl}/employees`, employee).pipe(
      tap((created) => {
        this._employee.set(created);
      }),
      finalize(() => this._loading.set(false))
    );
  }

  /**
   * Load active emergency contacts for the employee (excluding soft-deleted)
   */
  loadEmergencyContacts(employeeId: string = 'EMP001'): void {
    this.http.get<EmergencyContact[]>(`${this.baseUrl}/emergencyContacts?employeeId=${employeeId}`).pipe(
      catchError(() => of([]))
    ).subscribe((contacts) => {
      const active = contacts.filter((c) => !c.isDeleted);
      this._emergencyContacts.set(active);
    });
  }

  /**
   * Add a new emergency contact via HTTP POST
   */
  addEmergencyContact(contact: Omit<EmergencyContact, 'id'>): Observable<EmergencyContact> {
    const uniqueId = typeof crypto !== 'undefined' && crypto.randomUUID ? `EMG-${crypto.randomUUID()}` : `EMG-${Date.now()}`;
    const payload: EmergencyContact = {
      ...contact,
      id: uniqueId,
      isDeleted: false,
    };
    return this.http.post<EmergencyContact>(`${this.baseUrl}/emergencyContacts`, payload).pipe(
      tap((newContact) => {
        this._emergencyContacts.update((list) => [...list, newContact]);
      })
    );
  }

  /**
   * Update an existing emergency contact via HTTP PATCH
   */
  updateEmergencyContact(id: string, patch: Partial<EmergencyContact>): Observable<EmergencyContact> {
    return this.http.patch<EmergencyContact>(`${this.baseUrl}/emergencyContacts/${id}`, patch).pipe(
      tap((updated) => {
        this._emergencyContacts.update((list) =>
          list.map((item) => (item.id === id ? { ...item, ...updated } : item))
        );
      })
    );
  }

  /**
   * Soft-delete an emergency contact via HTTP PATCH (marks isDeleted: true)
   */
  softDeleteEmergencyContact(id: string): Observable<EmergencyContact> {
    const payload = {
      isDeleted: true,
      deletedAt: new Date().toISOString(),
    };
    return this.http.patch<EmergencyContact>(`${this.baseUrl}/emergencyContacts/${id}`, payload).pipe(
      tap(() => {
        this._emergencyContacts.update((list) => list.filter((item) => item.id !== id));
      })
    );
  }

  /**
   * Load active family details for the employee (excluding soft-deleted)
   */
  loadFamilyInfo(employeeId: string = 'EMP001'): void {
    this.http.get<FamilyMember[]>(`${this.baseUrl}/familyInformation?employeeId=${employeeId}`).pipe(
      catchError(() => of([]))
    ).subscribe((family) => {
      const active = family.filter((f) => !f.isDeleted);
      this._familyInfo.set(active);
    });
  }

  /**
   * Add a new family member via HTTP POST
   */
  addFamilyMember(member: Omit<FamilyMember, 'id'>): Observable<FamilyMember> {
    const uniqueId = typeof crypto !== 'undefined' && crypto.randomUUID ? `FAM-${crypto.randomUUID()}` : `FAM-${Date.now()}`;
    const payload: FamilyMember = {
      ...member,
      id: uniqueId,
      isDeleted: false,
    };
    return this.http.post<FamilyMember>(`${this.baseUrl}/familyInformation`, payload).pipe(
      tap((newMember) => {
        this._familyInfo.update((list) => [...list, newMember]);
      })
    );
  }

  /**
   * Update an existing family member via HTTP PATCH
   */
  updateFamilyMember(id: string, patch: Partial<FamilyMember>): Observable<FamilyMember> {
    return this.http.patch<FamilyMember>(`${this.baseUrl}/familyInformation/${id}`, patch).pipe(
      tap((updated) => {
        this._familyInfo.update((list) =>
          list.map((item) => (item.id === id ? { ...item, ...updated } : item))
        );
      })
    );
  }

  /**
   * Soft-delete a family member via HTTP PATCH (marks isDeleted: true)
   */
  softDeleteFamilyMember(id: string): Observable<FamilyMember> {
    const payload = {
      isDeleted: true,
      deletedAt: new Date().toISOString(),
    };
    return this.http.patch<FamilyMember>(`${this.baseUrl}/familyInformation/${id}`, payload).pipe(
      tap(() => {
        this._familyInfo.update((list) => list.filter((item) => item.id !== id));
      })
    );
  }

  /**
   * Convenience batch loader for profile view
   */
  loadFullProfile(employeeId: string = 'EMP001'): void {
    this.loadEmployee(employeeId);
    this.loadEmergencyContacts(employeeId);
    this.loadFamilyInfo(employeeId);
  }

  /**
   * Reset all employee state (e.g., on logout)
   */
  clear(): void {
    this._employee.set(null);
    this._emergencyContacts.set([]);
    this._familyInfo.set([]);
    this._error.set(null);
  }
}