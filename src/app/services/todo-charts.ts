import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TodoItem, todoChartsResponse} from '../../interfaces/todoChart';

@Injectable({
  providedIn: 'root',
})
export class TodoCharts {
  url="https://dummyjson.com/todos"
  constructor(private http:HttpClient){}
  
  getTodos(): Observable<todoChartsResponse> {
    return this.http.get<todoChartsResponse>(this.url);
  }
  addTodos(todo : string): Observable<TodoCharts>{
    return this.http.post<TodoCharts>(`${this.url}/add`, { todo, completed: false, userId: 5 });
  }
  // updateTodo(id:number, completed:boolean): Observable<TodoCharts>{
  //   return this.http.put<TodoCharts>(`${this.url}/add`, { completed } )
  // }
  updateTodo(id: number, completed: boolean): Observable<TodoItem> {
    return this.http.put<TodoItem>(`${this.url}/${id}`, { completed });
  }
  deleteTodo(id:number, completed:boolean): Observable<any>{
    return this.http.delete(`${this.url}/${id}`)
  }
}
