import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NewUser } from '../new-user/new-user';
import { Login } from '../login/login';

@Component({
  selector: 'app-users',
  imports: [ReactiveFormsModule,FormsModule,NewUser,Login],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  name: null|string= ""
  userId: number = 0
  constructor( private route:ActivatedRoute){}
  ngOnInit(){
    this.route.params.subscribe((params)=>{
      this.name = params['name']
      this.userId = params['id']
      console.log(this.name)
      console.log(this.userId)
    })
  }
  ////////////////////////////////
  username= new FormControl('jaydeep');
  password = new FormControl('jd123');
  display= false;
  displayValue(){
   console.log(this.username.value)
   console.log(this.password.value)
    this.display = !this.display
  }
  setValue(){
    this.username.setValue('jd')
    this.password.setValue('jd123')

  }

  ///////////////////////////////////////////////////////////////////////////
  usernameG = ""
  passwordG = ""
  emailG = ""

  profileForm = new FormGroup({
    usernameG: new FormControl('jd'),
    passwordG: new FormControl('jd@12'),
    emailG: new FormControl('jd12@gmail.com')
  })
  onSubmit(){
    console.log('On submit called')
    console.log(this.profileForm.value)
  }
  setValuesform(){
    this.profileForm.setValue({
      usernameG:'peter',
      passwordG:'peter@12',
      emailG: 'peter12@test.com'
    })
  }
  userNamevalidate=""
  passwordValidate=""
  emailValidate=""
  profileFormValidate= new FormGroup({
    userNamevalidate: new FormControl('',[Validators.required]),
    passwordValidate: new FormControl('',[Validators.required,Validators.minLength(5)]),
    emailValidate: new FormControl('',[Validators.required,Validators.email,Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)])
  })
  onSubmitValidate(){
    console.log('on submit validate called')
    console.log(this.profileFormValidate.value)

  }
  get usernameVal(){
    return this.profileFormValidate.get('userNamevalidate')
    }
  get passwordVal(){
    return this.profileFormValidate.get('passwordValidate')
  }
  get emailVal(){
    return this.profileFormValidate.get('emailValidate')  
  }
  userDetails: any = {}
  addDetails(data: any){
    console.log("details added")
    console.log(data)
    this.userDetails=data

  }

  NewUserName = 'New user Peter'
  onUserChange(val:string){
    this.NewUserName = val
  }


  users=['jay','sam','rahul','peter','john','jack','tony','Mehul1']
}
