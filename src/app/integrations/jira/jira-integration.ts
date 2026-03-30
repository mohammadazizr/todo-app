import { Component } from '@angular/core';

@Component({
  selector: 'app-jira-integration',
  template: `
    <div class="integration-container">
      <button class="integration-btn jira-btn" (click)="initiateJiraOAuth()">
        <span class="btn-icon">🌐</span>
        <span class="btn-text">Connect to Jira</span>
      </button>
    </div>
  `,
  styles: `
    .integration-container {
      display: inline-block;
      margin: 0.5rem;
    }

    .integration-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: all 0.2s;
    }

    .jira-btn {
      background: #0052cc;
      color: white;
    }

    .jira-btn:hover {
      background: #0041a3;
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0, 82, 204, 0.2);
    }

    .btn-icon {
      font-size: 1.2rem;
    }
  `,
})
export class JiraIntegration {
  initiateJiraOAuth() {
    // In a real application, this would redirect to Jira's OAuth endpoint
    alert(
      "Redirecting to Jira OAuth flow...\n\nIn a real application, this would redirect to Jira's OAuth endpoint for authentication.",
    );
  }
}
