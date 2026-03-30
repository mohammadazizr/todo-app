import { Component } from '@angular/core';
import { TodoList } from './todo-list/todo-list';
import { KanbanBoard } from './kanban-board/kanban-board';
import { JiraIntegration } from './integrations/jira/jira-integration';
import { TrelloIntegration } from './integrations/trello/trello-integration';

@Component({
  selector: 'app-root',
  imports: [TodoList, KanbanBoard, JiraIntegration, TrelloIntegration],
  template: `
    <div class="app-container">
      <h1>Project Management Dashboard</h1>
      <div class="integration-buttons">
        <app-jira-integration></app-jira-integration>
        <app-trello-integration></app-trello-integration>
      </div>
      <app-kanban-board></app-kanban-board>
    </div>
  `,
  styles: `
    .app-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem;
    }

    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }

    .integration-buttons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 2rem;
    }
  `,
})
export class App {}
