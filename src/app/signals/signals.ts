import { Component, computed, effect, Signal, signal } from '@angular/core';
// import { NgModel } from '@angular/forms';   
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-signals',
  // standalone: true,         
  imports: [FormsModule],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {

  count = signal(100)
  x = 10
  //  constructor(){
  //   effect(()=>{
  //     console.log(this.count());
  //     console.log(this.x);
  //   })
  //  }
  updateSignal() {
    this.count.set(this.count() + 1)

  }
  updateValue() {
    this.x = this.x + 1
  }
  data = signal<string | number>(10)
  dataComp: Signal<number> = computed(() => 200) //can not update  value in computed means const value  


  updateSignalStr() {
    this.data.set("hello")

  }


  a = signal(10)
  b = signal(20)
  c = computed(() => this.a() + this.b())
  d = signal(this.a() + this.b())
  showValues() {
    // console.log("computed signal value",this.c())
    // console.log("normal signal value",this.d)
    this.a.set(911)
    // console.log("after change")
    // console.log("computed signal value",this.c())
    // console.log("normal signal value",this.d)
  }
  // updateA(){
  //   this.a.set(200)
  // }






  displayCount = signal(0)
  userName = signal("jaydeep")
  displayFunctinality = false

  constructor() {
    effect(() => {
      // console.log(this.userName());
      if (this.displayCount() == 2) {
        this.displayFunctinality = true
        setTimeout(()=>{
          this.displayFunctinality = false
        }, 2000)
      }
      else {
        this.displayFunctinality = false
      }
    })
  }


  displayToggle() {
    this.displayCount.set(this.displayCount() + 1)
  }


  //////////////////////////////////////////
  users = ['jaydeep' ,'rahul','smith','peter','vinay','bruce','krish','priya','nisha']
  // users= []


  ///////////////////////////////////////////
  name=""
}
