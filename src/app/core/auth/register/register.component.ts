import { Component } from '@angular/core';
import {AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  //form group, form control>>> import module

//Validators: methodes,props



registerForm:FormGroup =new FormGroup({

  name:new FormControl(null,[Validators.required,Validators.minLength(4),Validators.maxLength(8)]),
  email:new FormControl(null,[Validators.required,Validators.email]),
  password:new FormControl(null,[Validators.required,Validators.pattern(/^[A-Z][a-z0-9]{7,}$/)]),
  rePassword:new FormControl(null,[Validators.required,]),
  phone:new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8,}$/)]),
},this.passwordMatchValidation)



submitregisteregisterForm(){
  // console.log(this.registerForm.get('email')?.errors)
  // console.log(this.registerForm)


  
}

passwordMatchValidation(x:AbstractControl){
  if(x.get('password')?.value ===x.get('rePassword')?.value
){return null;
  
}
else{
  return{mismatch:true}
}
}




}
