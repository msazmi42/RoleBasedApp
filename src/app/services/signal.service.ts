import { computed, Injectable, signal } from '@angular/core';
import { CartItem } from '../models/login';

@Injectable({
  providedIn: 'root'
})
export class SignalService {

  private items=signal<CartItem[]>([]);

  readonly cartItems=this.items.asReadonly();

  readonly totalItems=computed(()=>
  this.items().reduce((total,item)=>total+item.quatity,0)
  );

  readonly totalPrice=computed(()=>
  this.items().reduce((total,item)=>total+item.quatity*item.price,0)
  );

  addItem(newItem:CartItem){
    const existing=this.items().find(item=>item.id===newItem.id);

    if(existing){
      this.items.update(items=>
        items.map(item=>
          item.id===newItem.id?{...item,quantity:item.quatity+newItem.quatity}:item
        )
      );
    }else{
      this.items.update(items=>[...items,newItem]);
    }
  }

  removeItem(itemId:number){
    this.items.update(items=>items.filter(item=>item.id!==itemId));
  }

  clearCart(){
    this.items.set([]);
  }
  constructor() { }
}
