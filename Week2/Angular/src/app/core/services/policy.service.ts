import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CompanyPolicy } from '../models/policy.model';
import { environment } from '../../../environments/environment';
import { catchError, finalize, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PolicyService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  // Internal writable signals initialized clean
  private readonly _policies = signal<CompanyPolicy[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);

  // Readonly signals exposed to components
  readonly policies = this._policies.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  /**
   * Fetch all company policies
   */
  loadPolicies(): void {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<CompanyPolicy[]>(`${this.baseUrl}/policies`).pipe(
      catchError(() => {
        this._error.set('Failed to load company policies. Please check backend connection.');
        return of([]);
      }),
      finalize(() => this._loading.set(false))
    ).subscribe((policies) => {
      this._policies.set(policies);
    });
  }
}
