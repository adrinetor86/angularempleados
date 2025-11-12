import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {ServiceEmpleados} from '../../../services/service.empleados';
import {Router} from '@angular/router';
import {ServiceAuth} from '../../../services/service.auth';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {

  public userName!: string;
  public password!: string;

  @ViewChild('cajaUser') cajaUsername !: ElementRef;
  @ViewChild('cajaPass') cajaPassword !: ElementRef;


  constructor(private _serviceEmpleados:ServiceEmpleados,
              private _serviceAuth:ServiceAuth,
              private _router:Router) {}

  ngOnInit() {
    if(localStorage.getItem('authToken')){
      alert("Ya estas logueado")
      this._router.navigate(['/']);
    }
  }

  login(){

    this.userName=this.cajaUsername.nativeElement.value;
    this.password=this.cajaPassword.nativeElement.value;

    this._serviceEmpleados.login(this.userName, this.password)
      .subscribe(data=>{
        console.log(data.response);
         this._serviceAuth.storeToken(data.response);
         this._router.navigate(['/']);
      });
  }

}
