import { Component, inject, signal } from '@angular/core';
import { TodoCharts } from '../services/todo-charts';
import { TodoItem } from '../../interfaces/todoChart';
import { BaseChartDirective } from "ng2-charts";
import { ChartConfiguration } from 'chart.js';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: 'app-todochart',
  imports: [BaseChartDirective, FormsModule,ReactiveFormsModule],
  templateUrl: './todochart.html',
  styleUrl: './todochart.css',
})
export class Todochart {
  private todoService = inject(TodoCharts)
  private fb = inject(FormBuilder)

  profileform = this.fb.group({
    fullName: ['', Validators.required],
    bio: [''],
    department:['',Validators.required],
    experience:['junior'],
    skills: this.fb.group({
      angular:[false],
      aspnet:[false],
      chemical:[false]
    }),
    resume:[null]
  })
  todos = signal<TodoItem[]>([]);
  onFileChange(event: any){
    const file = event.target.files[0];
    this.profileform.patchValue({
      resume : file
    })
  }
  onSubmit(){
    console.log("profile form data ", this.profileform.value)
    alert("profile form submitted successfullly")
    this.profileform.reset()   
  }



























  // 
  // Chart Data: [Completed, Pending]
  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Completed', 'Pending'],
    datasets: [{ data: [0, 0], backgroundColor: ['#4caf50', '#f44336'] }]
  };
  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe(data => {
      this.todos.set(data.todos)
      this.updateChart()
    })
  }

  updateChart() {
    const done = this.todos().filter(data => data.completed).length
    const pending = this.todos().length - done

    this.doughnutChartData.datasets[0].data = [done, pending]
    this.doughnutChartData = { ...this.doughnutChartData }
  }

  onToggle(todo: TodoItem) {
    this.todoService.updateTodo(todo.id, !todo.completed).subscribe(() => {
      this.todos.update(list =>
        list.map(t => t.id === todo.id ? { ...t, completed: !t.completed } : t)
      );
      this.updateChart();
    });
  }
  onDelete(id: number) {
    const todo = this.todos().find(t => t.id === id);
    if (!todo) return;

    this.todoService.deleteTodo(id, todo.completed).subscribe(() => {
      this.todos.update(list => list.filter(t => t.id !== id));
      this.updateChart();
      
    });
    alert("This item has been deleted successfully!")
  }

}
