import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private USERS_KEY = 'moneywise_users';
  private LOGIN_KEY = 'moneywise_logged';
  private CURRENT_USER = 'moneywise_user';

  register(user:any){

    const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');

    users.push(user);

    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));

  }

  login(email:string,password:string){

    const users = JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');

    const foundUser = users.find((u:any) =>
      u.email === email && u.password === password
    );

    if(foundUser){

      localStorage.setItem(this.LOGIN_KEY,'true');

      // guardar usuario activo
      localStorage.setItem(this.CURRENT_USER,email);

      return true;
    }

    return false;

  }

  isLogged(){

    return localStorage.getItem(this.LOGIN_KEY) === 'true';

  }

  logout(){

    localStorage.removeItem(this.LOGIN_KEY);
    localStorage.removeItem(this.CURRENT_USER);

  }

}