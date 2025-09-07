import { Component, inject } from '@angular/core';
import { SignalService } from '../services/signal.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signal',
  imports: [CommonModule],
  templateUrl: './signal.component.html',
  styleUrl: './signal.component.css'
})
export class SignalComponent {

  products=[
    {id:1,name:'Apple',price:1.99},
    {id:2,name:'Banana',price:0.99}
  ]
  private signalService=inject(SignalService)

  cartItems=this.signalService.cartItems;
  totalItems=this.signalService.totalItems;
  totalPrice=this.signalService.totalPrice;

  remove(id:number){
    this.signalService.removeItem(id);
  }
  addToCart(product:{id:number;name:string;price:number}){
    this.signalService.addItem({...product,quatity:1})
  }

}
