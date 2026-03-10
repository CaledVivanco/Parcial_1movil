import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {

  email: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(){

    if(!this.email || !this.password){
      alert("Complete todos los campos");
      return;
    }

    const success = this.authService.login(this.email, this.password);
if(success){

  localStorage.setItem('moneywise_user', this.email);

  this.router.navigateByUrl('/dashboard');


      

    }else{

      alert("Credenciales incorrectas");

    }

  }

}