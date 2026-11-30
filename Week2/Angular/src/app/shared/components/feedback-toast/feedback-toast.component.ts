import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

export interface FeedbackMessage {
  type: 'success' | 'error' | 'info';
  text: string;
}

@Component({
  selector: 'app-feedback-toast',
  standalone: true,
  template: `
    @if (feedback()) {
      <div class="feedback-banner" [class]="'feedback-' + feedback()!.type" role="alert">
        <div class="banner-content">
          @if (feedback()!.type === 'success') {
            <svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          } @else if (feedback()!.type === 'error') {
            <svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          } @else {
            <svg class="feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="16" x2="12" y2="12"></line>
              <line x1="12" y1="8" x2="12.01" y2="8"></line>
            </svg>
          }
          <span class="feedback-text">{{ feedback()!.text }}</span>
        </div>
        <button type="button" class="dismiss-btn" (click)="dismiss.emit()" aria-label="Dismiss message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    }
  `,
  styles: [`
    .feedback-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      margin-bottom: 1.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      animation: slideIn 0.2s ease-out;
      box-shadow: var(--shadow-sm);
    }
    .banner-content {
      display: flex;
      align-items: center;
      gap: 0.625rem;
    }
    .feedback-icon {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }
    .feedback-success {
      background-color: var(--color-status-present-bg);
      color: var(--color-status-present-text);
      border: 1px solid rgba(21, 128, 61, 0.25);
    }
    .feedback-error {
      background-color: var(--color-status-absent-bg);
      color: var(--color-status-absent-text);
      border: 1px solid rgba(185, 28, 28, 0.25);
    }
    .feedback-info {
      background-color: var(--color-primary-subtle);
      color: var(--color-primary);
      border: 1px solid rgba(59, 130, 246, 0.25);
    }
    .dismiss-btn {
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--radius-sm);
      opacity: 0.7;
      transition: opacity var(--transition-fast);
      color: inherit;
    }
    .dismiss-btn:hover {
      opacity: 1;
    }
    .dismiss-btn svg {
      width: 14px;
      height: 14px;
    }
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedbackToastComponent {
  readonly feedback = input<FeedbackMessage | null>(null);
  readonly dismiss = output<void>();
}
