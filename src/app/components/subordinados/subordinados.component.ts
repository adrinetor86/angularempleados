import {Component, OnInit} from '@angular/core';
import {ServiceEmpleados} from '../../services/service.empleados';
import {Empleado} from '../../models/empleado';
import {Router} from '@angular/router';

@Component({
  selector: 'app-subordinados',
  standalone: false,
  templateUrl: './subordinados.component.html',
  styleUrl: './subordinados.component.css',
})
export class SubordinadosComponent implements OnInit {

  public arrSubordinados!: Array<Empleado>;
  constructor(private _serviceEmpleados:ServiceEmpleados,private _router:Router) { }

  ngOnInit(): void {

    if(localStorage.getItem('authToken')){
      this._serviceEmpleados.getSubordinados(localStorage.getItem('authToken'))
        .subscribe(data => {
          console.log(data);
          this.arrSubordinados = data;
        })
    }else{
      this._router.navigate(['/']);
    }
  }


}
