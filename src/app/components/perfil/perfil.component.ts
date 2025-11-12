import {Component, OnInit} from '@angular/core';
import {ServiceEmpleados} from '../../services/service.empleados';
import {Empleado} from '../../models/empleado';
import {Router} from '@angular/router';
import {ServiceAuth} from '../../services/service.auth';

@Component({
  selector: 'app-perfil',
  standalone: false,
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.css',
})
export class PerfilComponent implements OnInit {

  public empleado !: Empleado;

  constructor(private _serviceEmpleados:ServiceEmpleados,
              private _serviceAuth:ServiceAuth,
              private _router:Router) {

  }

  ngOnInit() {

    if(!localStorage.getItem('authToken')){
      this._router.navigate(['/']);
    }

    this._serviceEmpleados.getProfile(localStorage.getItem("authToken"))
      .subscribe(data=>{

        console.log(data);

        this.empleado = new Empleado(
          data.idEmpleado,data.apellido,data.oficio,data.salario,data.director
        );
      })
  }

  cerrarSesion(){
    this._serviceAuth.deleteToken()
    this._router.navigate(['/']);
  }
}
