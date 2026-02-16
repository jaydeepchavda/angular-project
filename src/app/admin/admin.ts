import { Component, Input ,Output,EventEmitter, booleanAttribute} from '@angular/core';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  @Input ({ required: true}) adminName! : string;
  @Input ({  transform: booleanAttribute }) isSuperAdmin: boolean = false;
  @Input() lastLogin : string = "never"
  // output event
  @Output() toggleRoleEvent = new EventEmitter<boolean>()
  @Output() logOutEvent = new EventEmitter<void>();
  
  logout(){
    this.logOutEvent.emit()
  }
  toggleRole(){
    this.toggleRoleEvent.emit(!this.isSuperAdmin);
  }
}
