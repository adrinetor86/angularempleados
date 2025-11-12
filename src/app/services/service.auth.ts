import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';

@Injectable()

export class ServiceAuth {

  logged: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.UserIsLogged());

  constructor() {
    this.logged.next(this.UserIsLogged());
  }

  get isLogged(): Observable<boolean> {
    return this.logged.asObservable();
  }

  storeToken(authToken: string): void {
    localStorage.setItem('authToken', authToken);
    this.logged.next(true); // Publica que el usuario está logueado
  }

  UserIsLogged():boolean{
    return !!localStorage.getItem('authToken');
  }

  deleteToken(){
    localStorage.removeItem('authToken');
    this.logged.next(false);
  }


}
