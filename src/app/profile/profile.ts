import { CommonModule } from '@angular/common';
import { Component, Output,EventEmitter } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyConvertorPipe } from '../pipe/currency-convertor-pipe';

@Component({
  selector: 'app-profile',
   standalone: true, 
  imports: [CommonModule,CurrencyConvertorPipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  constructor(private route:ActivatedRoute){}
  userName: string | null = ""
  //child component profile send data to parent compoent counter 
   @Output() getUsers = new EventEmitter()
  users = ['jaydeep','rahul','priya','Neha','peter','john']

  // ngOnInit(){
  //   this.userName=this.route.snapshot.paramMap.get('name');
  //   // this.userName=params['name'];
  //   console.log(this.userName)
  //   this.getUsers.emit(this.users)
  // }
  loadData(){
    this.getUsers.emit(this.users)
  }
  
  ///////////////

  title = "unfiltered way"

  date = new Date()
  amount= 10
} 
