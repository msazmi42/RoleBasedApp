import { Component } from '@angular/core';
import { ServicesService } from '../../services/services.service';
import { getUser } from '../../models/login';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule,ScrollingModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {

  public user!:any;
  public items!:any;
  public userData!:any;
  constructor(private service:ServicesService,private router:Router){
    
  }
  ngOnInit(){
    this.getUserInfo()
    this.getUserList()
    
  }

  getUserList(){
    this.service.getAllUser().subscribe({
      next:res=>{
        this.user=res;
        //this.items = Array.from({ length: 10000 }).map((_, i) => `Item #${i}`);
        console.log(this.user)
      },
      error:err=>{

      }
    })
  }
  logOut(){
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
  deleteUser(id:number){
    this.service.deleteUser(id).subscribe({
      next:res=>{
        this.getUserList();
      },
      error:err=>{

      }
    })
  }
  getUserInfo(){
    const token=localStorage.getItem('token');
    if(!token){
      return false;
    }else{
      this.userData=jwtDecode(token);
      console.log(this.userData)
      return this.userData;
    }
  }
  signal(){
    this.router.navigate(['/signal']);
  }

}
