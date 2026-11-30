import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

/**
 * Functional Auth Interceptor: Attaches Bearer JWT token & X-Employee-Id to outgoing requests
 * Only applies to internal API requests matching environment.apiBaseUrl to prevent token leakage.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const currentUser = authService.currentUser();
  const isInternalApi = req.url.startsWith(environment.apiBaseUrl);

  if (currentUser?.token && isInternalApi) {
    const clonedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${currentUser.token}`,
        'X-Employee-Id': currentUser.employeeId,
      },
    });
    return next(clonedReq);
  }

  return next(req);
};
