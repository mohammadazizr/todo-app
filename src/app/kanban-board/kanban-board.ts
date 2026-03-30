import { Component, signal, effect } from '@angular/core';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

interface Column {
  id: string;
  title: string;
  todoIds: number[];
}

@Component({
  selector: 'app-kanban-board',
  template: `
    <div class="kanban-container">
      <h1>Kanban Board</h1>

      <div class="columns-container">
        @for (column of columns(); track column.id) {
          <div
            class="kanban-column"
            [class.drag-over]="draggedOverColumn === column.id"
            (dragover)="dragOver($event, column.id)"
            (dragleave)="dragLeave($event)"
            (drop)="drop($event, column.id)"
          >
            <div class="column-header">
              <h2>{{ column.title }}</h2>
              <span class="card-count">{{ column.todoIds.length }}</span>
            </div>

            <div class="cards-container">
              @for (todoId of column.todoIds; track todoId) {
                @if (todos().find(t => t.id === todoId)) {
                  @let todo = todos().find(t => t.id === todoId)!;
                  <div
                    class="kanban-card"
                    [class.done]="todo.done"
                    draggable="true"
                    (dragstart)="dragStart($event, todo.id)"
                    (dragend)="draggedTodo = null"
                  >
                    <div class="card-content">
                      <h3>{{ todo.text }}</h3>
                      <div class="card-actions">
                        <button
                          class="toggle-btn"
                          (click)="toggleTodo(todo.id)"
                          [attr.aria-label]="todo.done ? 'Mark as incomplete' : 'Mark as complete'"
                        >
                          {{ todo.done ? ' undone' : ' done' }}
                        </button>
                        <button
                          class="delete-btn"
                          (click)="deleteTodo(todo.id)"
                          aria-label="Delete todo"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  </div>
                }
              }

              <div class="add-card" (click)="addTodo(column.id)">
                <span class="plus-sign">+</span>
                <span>Add Card</span>
              </div>
            </div>
          </div>
        }
      </div>

      <div class="add-column">
        <button (click)="addColumn()">+ Add Column</button>
      </div>
    </div>
  `,
  styles: `
    .kanban-container {
      max-width: 1200px;
      margin: 0 auto;
      font-family: system-ui, sans-serif;
      padding: 1rem;
    }

    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }

    .columns-container {
      display: flex;
      gap: 1rem;
      margin-bottom: 1rem;
      min-height: 400px;
    }

    .kanban-column {
      flex: 1;
      background: #f5f7fa;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      padding: 1rem;
      min-width: 250px;
      transition: all 0.2s;
    }

    .kanban-column.drag-over {
      background: #e3f2fd;
      box-shadow: 0 0 0 2px #2196f3;
    }

    .column-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid #ddd;
    }

    .card-count {
      background: #e0e0e0;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
    }

    .cards-container {
      min-height: 300px;
    }

    .kanban-card {
      background: white;
      border-radius: 6px;
      padding: 1rem;
      margin-bottom: 0.75rem;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
      cursor: grab;
      transition: all 0.2s;
      border-left: 3px solid #2196f3;
      position: relative;
    }

    .kanban-card.done {
      border-left-color: #4caf50;
      opacity: 0.7;
    }

    .kanban-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }

    .kanban-card:active {
      cursor: grabbing;
    }

    .card-content {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .card-content h3 {
      margin: 0 0 0.5rem 0;
      color: #333;
      font-size: 1rem;
    }

    .card-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }

    .toggle-btn,
    .delete-btn {
      padding: 0.25rem 0.5rem;
      background: #e0e0e0;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.8rem;
      transition: background 0.2s;
    }

    .toggle-btn:hover,
    .delete-btn:hover {
      background: #d0d0d0;
    }

    .delete-btn {
      background: #ffebee;
      color: #c62828;
    }

    .delete-btn:hover {
      background: #ffcdd2;
    }

    .add-card {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      background: #e0e0e0;
      border-radius: 6px;
      padding: 1rem;
      margin-top: 0.75rem;
      cursor: pointer;
      transition: all 0.2s;
    }

    .add-card:hover {
      background: #d0d0d0;
    }

    .plus-sign {
      font-size: 1.2rem;
    }

    .add-column {
      text-align: center;
      margin-top: 1rem;
    }

    .add-column button {
      padding: 0.75rem 1.5rem;
      background: #2196f3;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.2s;
    }

    .add-column button:hover {
      background: #1976d2;
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .columns-container {
        flex-direction: column;
      }

      .kanban-container {
        padding: 0.5rem;
      }
    }
  `,
})
export class KanbanBoard {
  // Todos state
  todos = signal<Todo[]>([
    { id: 1, text: 'Create project plan', done: false },
    { id: 2, text: 'Design wireframes', done: false },
    { id: 3, text: 'Implement core features', done: false },
    { id: 4, text: 'Write documentation', done: false },
    { id: 5, text: 'Deploy to production', done: false },
  ]);

  // Columns state
  columns = signal<Column[]>([
    { id: 'todo', title: 'To Do', todoIds: [1, 2] },
    { id: 'inprogress', title: 'In Progress', todoIds: [3] },
    { id: 'done', title: 'Done', todoIds: [4, 5] },
  ]);

  // Drag state
  draggedTodo: number | null = null;
  draggedOverColumn: string | null = null;

  constructor() {
    // Initialize todos with proper done state
    effect(() => {
      const currentTodos = this.todos();
      const allTodoIds = new Set(currentTodos.map((t) => t.id));

      this.columns.update((columns) =>
        columns.map((col) => ({
          ...col,
          todoIds: col.todoIds.filter((id) => allTodoIds.has(id)),
        })),
      );
    });
  }

  // Handle drag start
  dragStart(event: DragEvent, todoId: number): void {
    if (event.dataTransfer) {
      event.dataTransfer.setData('todoId', todoId.toString());
      event.dataTransfer.effectAllowed = 'move';
      this.draggedTodo = todoId;
    }
  }

  // Handle drag over
  dragOver(event: DragEvent, columnId: string): void {
    event.preventDefault();
    this.draggedOverColumn = columnId;
  }

  // Handle drag leave
  dragLeave(event: DragEvent): void {
    this.draggedOverColumn = null;
  }

  // Handle drop on column
  drop(event: DragEvent, columnId: string): void {
    event.preventDefault();

    const todoId = parseInt(event.dataTransfer?.getData('todoId') ?? '0');
    if (!todoId || !this.draggedTodo) return;

    // Remove todo from its current column
    this.moveToColumn(todoId, columnId);

    this.draggedTodo = null;
    this.draggedOverColumn = null;
  }

  // Move todo to a specific column
  private moveToColumn(todoId: number, targetColumnId: string): void {
    // Find current column of this todo
    const currentColumn = this.columns().find((col) => col.todoIds.includes(todoId));

    if (currentColumn && currentColumn.id !== targetColumnId) {
      // Add to new column
      this.columns.update((cols) =>
        cols.map((col) =>
          col.id === targetColumnId ? { ...col, todoIds: [...col.todoIds, todoId] } : col,
        ),
      );

      // Remove from old column
      this.columns.update((cols) =>
        cols.map((col) =>
          col.id === currentColumn.id
            ? { ...col, todoIds: col.todoIds.filter((id) => id !== todoId) }
            : col,
        ),
      );
    }
  }

  // Add a new todo to a specific column
  addTodo(columnId: string): void {
    const input = prompt('Enter todo text:');
    if (!input) return;

    const newId = Math.max(0, ...this.todos().map((t) => t.id)) + 1;
    const newTodo: Todo = {
      id: newId,
      text: input,
      done: false,
    };

    this.todos.update((todos) => [...todos, newTodo]);

    this.columns.update((cols) =>
      cols.map((col) => (col.id === columnId ? { ...col, todoIds: [...col.todoIds, newId] } : col)),
    );
  }

  // Add a new column
  addColumn(): void {
    const input = prompt('Enter column name:');
    if (!input) return;

    const newColumn: Column = {
      id: `col-${Date.now()}`,
      title: input,
      todoIds: [],
    };

    this.columns.update((cols) => [...cols, newColumn]);
  }

  // Toggle todo completion
  toggleTodo(todoId: number): void {
    this.todos.update((todos) =>
      todos.map((todo) => (todo.id === todoId ? { ...todo, done: !todo.done } : todo)),
    );
  }

  // Delete todo
  deleteTodo(todoId: number): void {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== todoId));

    this.columns.update((cols) =>
      cols.map((col) => ({
        ...col,
        todoIds: col.todoIds.filter((id) => id !== todoId),
      })),
    );
  }
}
