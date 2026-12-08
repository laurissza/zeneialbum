/*
* File: app.routes.ts
* Author: Kocsis Laura
* Copyright: 2026, Kocsis Laura
* Group: én
* Date: 2026-12-08
* Github: https://github.com/felhasznaloneved/
* Licenc: MIT
*/


import { Routes } from '@angular/router';
import {HomeComponent} from './home-component/home-component';
import {TablaComponent} from './tabla-component/tabla-component';
import {AboutComponent} from './about-component/about-component';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full' },
    {path: 'home', component: HomeComponent},
    {path: 'tabla', component: TablaComponent},
    {path: 'about', component: AboutComponent},
    {path: '**', redirectTo: 'home' }
];
