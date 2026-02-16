import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-projects',
  imports: [FormsModule,],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  task=""
  taskList:{id:number,task:string} [] = []
  addTask(){
    this.taskList.push({id:this.taskList.length+1,task:this.task})
  }
  deleteTask(taskId:number){
    this.taskList= this.taskList.filter((item)=> item.id != taskId)
  }
  bgcolor="red"
  fontSize = "30"
  textColor = "white"
  zoom=false


  ///////////////////////////////////////////////////
  show=true
}
