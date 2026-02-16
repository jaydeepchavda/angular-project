import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Profile } from '../profile/profile';

@Component({
  selector: 'app-counter',
  imports: [RouterLink,FormsModule,Profile],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

   constructor(private router:Router){}

  count: number = 0
  // handleIncrement(){
  //    this.count = this.count + 1
  // }
  // handleDecrement(){
  //   this.count = this.count - 1
  // }
  // handleReset(){
  //   this.count= 0
  // }

  handleCounter(val: string) {
    if (val == "plus") {
      this.count = this.count + 1
    }
    else if (val == "minus") {
      if(this.count <= 0){
         this.count=0
      }
      else
        {
        this.count = this.count - 1
      }
    } 
     else {
      this.count =  0
    }
  }
  gotoprofile(name:string){
    this.router.navigate(['/profile'],{queryParams:{name}})
  }
  usersOne = [
    {
      id:1,
      name:'Jaydeep',
      age:26,
      email:'jaydeep@gmail.com'
    },{
      id:2,
      name:'rahul',
      age:26,
      email:'rahul@gmail.com'
    },{
      id:3,
      name:'priya',
      age:26,
      email:'priya@gmail.com'
    }
  ]
  users:undefined|string [];
  
  handleUsers(users:string []){
    // console.log(users)
    this.users=users
  }
}
