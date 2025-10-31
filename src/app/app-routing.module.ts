import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginScreenComponent } from './screens/login-screen/login-screen.component';
import { RegistroUsuariosScreensComponent } from './screens/registro-usuarios-screens/registro-usuarios-screens.component'


const routes: Routes = [
  { path: '', component: LoginScreenComponent },            
  { path: 'registro', component: RegistroUsuariosScreensComponent },
  { path: '**', redirectTo: '' }                              
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
