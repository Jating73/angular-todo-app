import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private todos: Todo[] = [];
  private todosSubject = new BehaviorSubject<Todo[]>(this.todos);

  todos$ = this.todosSubject.asObservable();

  addTodo(title: string): void {
    this.todos.push({
      id: Date.now(),
      title,
      completed: false
    });
    this.todosSubject.next(this.todos);
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed;
    this.todosSubject.next(this.todos)
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.todosSubject.next(this.todos)
  }
}
