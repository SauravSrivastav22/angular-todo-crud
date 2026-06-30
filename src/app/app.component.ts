import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { Todo } from './todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>📝 Todo CRUD</h1>

      <div class="row">
        <input type="text" [(ngModel)]="newTitle" (keyup.enter)="add()"
               placeholder="What needs doing?" />
        <button (click)="add()">Add</button>
      </div>

      <ul>
        <li *ngFor="let t of todos">
          <input type="checkbox" [checked]="t.done" (change)="toggle(t.id)" />
          <span [class.done]="t.done">{{ t.title }}</span>
          <button class="del" (click)="remove(t.id)">✕</button>
        </li>
      </ul>

      <p *ngIf="todos.length === 0">Nothing to do 🎉</p>
      <p *ngIf="todos.length > 0">{{ doneCount }} of {{ todos.length }} done</p>
    </div>
  `,
})
export class AppComponent {
  newTitle = '';

  constructor(private svc: TodoService) {}

  get todos(): Todo[] {
    return this.svc.getAll();
  }

  get doneCount(): number {
    return this.todos.filter((t) => t.done).length;
  }

  add(): void {
    this.svc.add(this.newTitle);
    this.newTitle = '';
  }

  toggle(id: number): void {
    this.svc.toggle(id);
  }

  remove(id: number): void {
    this.svc.remove(id);
  }
}
