import { Component, Input } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css'
})
export class TodoItemComponent {
  @Input() todo!: Todo

  constructor(private todoService: TodoService) {

  }

  toggle() {
    this.todoService.toggleTodo(this.todo.id)
  }
  delete() {
    this.todoService.deleteTodo(this.todo.id)
  }
}
