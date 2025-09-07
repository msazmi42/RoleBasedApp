import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { UserListComponent } from './pages/user-list/user-list.component';
import { authGuard } from './auth.guard';
import { signal } from '@angular/core';
import { SignalComponent } from './signal/signal.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent
    },
    {
        path:'userList',
        component:UserListComponent,
        canActivate:[authGuard]
    },
    {
        path:'home',
        component:HomeComponent,
        canActivate:[authGuard]
    },
    {
        path:'signal',
        component:SignalComponent,
        canActivate:[authGuard]
    }
];
