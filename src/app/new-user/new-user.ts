import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-new-user',
  imports: [],
  templateUrl: './new-user.html',
  styleUrl: './new-user.css',
})
export class NewUser {
  @Input() user:string = ''
  @Input() city:string = ""

  @Input() name:string =""
}
