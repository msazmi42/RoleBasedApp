export class Login {
    public  emailid!:string;
    public  password!:string;  
}

export interface getUser{
    id:number;
    name:string;
    email:string;
    role:string;
    isActive:boolean;
    dateCreated:string
}

export interface CartItem{
    id:number;
    name:string;
    price:number;
    quatity:number;
}
