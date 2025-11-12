import {Component, OnInit} from '@angular/core';
import {Subscription} from 'rxjs';
import {ServiceEmpleados} from '../../services/service.empleados';
import {ServiceAuth} from '../../services/service.auth';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {

  // public isLogged!: boolean;
  userSub!: Subscription;
  isLogged:boolean= false;

  constructor(private _serviceAuth:ServiceAuth){
    this.isLogged = false;
  }

  ngOnInit() {


    this.userSub = this._serviceAuth.isLogged.subscribe((value) => {
      this.isLogged = value; // Actualiza automáticamente


      this.userSub = this._serviceAuth.isLogged.subscribe({
        next: (value): any => {
          this.isLogged = value;
        }
      });
    })
    this.isLogged = this._serviceAuth.UserIsLogged();
  }

  borrarToken(){

    this._serviceAuth.deleteToken()
  }

}
