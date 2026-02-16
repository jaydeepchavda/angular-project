import { Component } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
     name=""
     displayName=""
     email=""
     handleEvent(event: MouseEvent) {
      console.log('event called'); 
      console.log(event.type,event.target);    // "click"
      console.log((event.target as Element).className);  // btn
    }
    handleClickDiv(event: MouseEvent){
      console.log("event",event.type ,"on div")
    }
    

    handleInputDiv(event:Event){
      console.log("function called", event.type)
      console.log("input box value: ", (event.target as HTMLInputElement).value)
    }
    getName(event: Event){
        this.name=(event.target as HTMLInputElement).value 
    }
    showName(){
        this.displayName = this.name
    }
    SetName(){
      this.name="jaydip"
      this.displayName= this.name
    }
    getEmail(val: string){
        this.email=val
    }
    setEmail(){
      this.email="user1@gmail.com"
    }
    display= true
    hide(){
      this.display=false
    }
    show(){
      this.display=true
    }

    toggleDivValue=true
    toggleDiv(){
      this.toggleDivValue= !this.toggleDivValue
    }


    color = "red"
    handleColor(val: string){
      this.color= val
    }

    changeColor(event: Event){
      this.color = (event.target as HTMLInputElement).value
    }

    users = ["anil","sam","peter","rahul","bruce","krish","neel"]
    students=[
      {name:'jaydeep',age:25,email:"jd@gmail.com"},
      {name:'rahul',age:22,email:"rahul12@gmail.com"},

      {name:'krish',age:23,email:"krish23@gmail.com"},

      {name:'neha',age:32,email:"neha22@gmail.com"},

      {name:'subham',age:43,email:"subham43@gmail.com"},

   
    ]
    nameHere = ""
     getNameHere(name:string){
      this.nameHere= name
    }
}
