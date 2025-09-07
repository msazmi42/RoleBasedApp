import { Component, inject, Inject } from '@angular/core';
import { ServicesService } from '../../services/services.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

 
  
  loginForm:FormGroup=new FormGroup({
    emailid:new FormControl('mo.shahid2762@gmail.com'),
    password:new FormControl('')
  })
  service=inject(ServicesService)
  rout=inject(Router)

  login(){
    this.service.login(this.loginForm.value).subscribe({
      next:(res:any)=>{
        localStorage.setItem('token',res.token)
        this.rout.navigate(['/userList'])
      },
      error:err=>{
        console.log('failed');
      }
    })
  }
}
