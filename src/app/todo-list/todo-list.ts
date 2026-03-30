import { Component, signal, computed } from '@angular/core';

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

interface Project {
  id: number;
  name: string;
  todos: Todo[];
}

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {
  projects = signal<Project[]>([{ id: 1, name: 'My First Project', todos: [] }]);
  selectedId = signal<number>(1);
  inputText = signal('');
  projectName = signal('');

  selectedProject = computed(() => this.projects().find((p) => p.id === this.selectedId()));

  completedCount = computed(() => this.selectedProject()?.todos.filter((t) => t.done).length ?? 0);

  addProject() {
    const name = this.projectName().trim();
    if (!name) return;

    this.projects.update((p) => [...p, { id: Date.now(), name, todos: [] }]);
    this.selectedId.set(Date.now());
    this.projectName.set('');
  }

  selectProject(id: number) {
    this.selectedId.set(id);
  }

  deleteProject(id: number) {
    const remaining = this.projects().filter((p) => p.id !== id);
    this.projects.set(remaining);
    if (this.selectedId() === id) {
      this.selectedId.set(remaining[0]?.id ?? 0);
    }
  }

  addTodo() {
    const text = this.inputText().trim();
    if (!text) return;

    this.projects.update((projects) =>
      projects.map((p) =>
        p.id === this.selectedId()
          ? { ...p, todos: [...p.todos, { id: Date.now(), text, done: false }] }
          : p,
      ),
    );
    this.inputText.set('');
  }

  toggleTodo(todoId: number) {
    this.projects.update((projects) =>
      projects.map((p) =>
        p.id === this.selectedId()
          ? {
              ...p,
              todos: p.todos.map((t) => (t.id === todoId ? { ...t, done: !t.done } : t)),
            }
          : p,
      ),
    );
  }

  removeTodo(todoId: number) {
    this.projects.update((projects) =>
      projects.map((p) =>
        p.id === this.selectedId() ? { ...p, todos: p.todos.filter((t) => t.id !== todoId) } : p,
      ),
    );
  }
}
