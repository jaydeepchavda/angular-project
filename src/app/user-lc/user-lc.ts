import { Component } from '@angular/core';
import { Admin } from "../admin/admin";

@Component({
  selector: 'app-user-lc',
  imports: [Admin],
  templateUrl: './user-lc.html',
  styleUrl: './user-lc.css',
})
export class UserLC {
  name = 'jaydeep'
  isMaster = true;
  role="root"
  lastSeen = "1 Hour ago"

  onLogout(){
    console.log('logout called')
    this.name='guest'
    this.isMaster = false;
    this.lastSeen="log out now"
  
  }
  onRoleChange(newRole:boolean){
    console.log('role changed')
    this.isMaster = newRole
  }
  constructor() {
    console.log('constructor called')
    this.name = 'jay'
    // console.log(this.name)
  }
  ngOnInit(): void {
    console.log('ngOnInit called')

    this.name = 'jaydeep chavda'
    // console.log(this.name)
  }

  ngOnChanges(): void {
    console.log('ngOnChanges called')
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy called')
  }
  
}
