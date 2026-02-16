import { Component } from '@angular/core';
import { Products } from '../services/products';
import { Users } from '../services/users';
import { User } from '../../interfaces/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-items',
  imports: [FormsModule],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {

  productList: any
  users: User[] = []
  selectedUser: User | undefined;


  constructor(private productService: Products, private userService: Users) { }
  ngOnInit() {
    this.productService.getProductList().subscribe((data: any) => {
      this.productList = data.products
      console.log(data)

    });
    this.getUser()

  }
  getUser() {
    this.userService.getUsers().subscribe((userData: User[]) => {
      this.users = userData
    })
  }
  addUser(user: User) {
    if (!this.selectedUser) {
      this.userService.saveUsers(user).subscribe({
        next: (data) => {
          this.getUser();

          console.log('User saved successfully:', data);
        },
        error: (err) => {
          console.error('Post failed:', err);
        }
      })
    } else {
      console.log(user)
      const userData = {...user,id:this.selectedUser.id}
      this.userService.updateUser(userData).subscribe((data)=>{
        if(data){
          this.getUser()
        }
      })
    }

  }
  deleteUser(id: any) {
    this.userService.deleteUser(id).subscribe({
      next: (data) => {
        console.log(data)
        this.getUser()
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
  selectUser(id: any) {
    this.userService.getSelectedUser(id).subscribe((data: User) => {
      this.selectedUser = data
      console.log(data)
    })
  }
}
