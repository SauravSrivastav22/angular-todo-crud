import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private todos: Todo[] = [
    { id: 1, title: 'Learn Angular', done: true },
    { id: 2, title: 'Build a CRUD app', done: false },
  ];
  private nextId = 3;

  getAll(): Todo[] {
    return this.todos;
  }

  add(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    this.todos.push({ id: this.nextId++, title: trimmed, done: false });
  }

  toggle(id: number): void {
    const t = this.todos.find((x) => x.id === id);
    if (t) t.done = !t.done;
  }

  remove(id: number): void {
    this.todos = this.todos.filter((x) => x.id !== id);
  }
}
