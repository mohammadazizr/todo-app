import { Component } from '@angular/core';

@Component({
  selector: 'app-trello-integration',
  template: `
    <div class="integration-container">
      <button class="integration-btn trello-btn" (click)="initiateTrelloOAuth()">
        <span class="btn-icon">📊</span>
        <span class="btn-text">Connect to Trello</span>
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

    .trello-btn {
      background: #0079bf;
      color: white;
    }

    .trello-btn:hover {
      background: #005a87;
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0, 121, 191, 0.2);
    }

    .btn-icon {
      font-size: 1.2rem;
    }
  `,
})
export class TrelloIntegration {
  initiateTrelloOAuth() {
    // In a real application, this would redirect to Trello's OAuth endpoint
    alert(
      "Redirecting to Trello OAuth flow...\n\nIn a real application, this would redirect to Trello's OAuth endpoint for authentication.",
    );
  }
}
