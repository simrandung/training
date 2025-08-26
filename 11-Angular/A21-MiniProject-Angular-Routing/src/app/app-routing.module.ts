import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { BooksListComponent } from './books-list/books-list.component';
import { NotFoundComponent } from './not-found/not-found.component';


const routes: Routes = [
 
 {path:'home',component:HomeComponent},
 {path: 'about', component: AboutComponent},
 {path: 'contact', component: ContactComponent},
 {path: 'books', component: BooksListComponent},
 {path: '', redirectTo:'/home',pathMatch:'full'},
 {path:'**', redirectTo:'/home'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
