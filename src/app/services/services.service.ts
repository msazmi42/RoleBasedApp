import { Injectable } from '@angular/core';
import { getUser, Login } from '../models/login';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServicesService {

  baseUrl=environment.baseUrl;


  constructor(private http:HttpClient) { }

  login(login:Login){
    return this.http.post(`${this.baseUrl}Auth`,login);
  }
  getAllUser(){
    return this.http.get<getUser>(`${this.baseUrl}User`)
  }
  deleteUser(id:number){
    return this.http.delete(`${this.baseUrl}User/${id}`)
  }
}
