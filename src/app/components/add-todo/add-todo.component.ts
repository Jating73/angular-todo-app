import { Component } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})
export class AddTodoComponent {

  title = '';

  constructor(private todoService: TodoService) { }

  addTodo() {
    if (this.title.trim()) {
      this.todoService.addTodo(this.title)
      this.title = ''
    }
  }
}
