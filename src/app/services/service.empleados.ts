import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {BehaviorSubject, Observable} from 'rxjs';
import {environment} from '../../environments/environment';
import {Empleado} from '../models/empleado';

@Injectable()

export class ServiceEmpleados {


  constructor(private http: HttpClient) {
  }

  login(user: string, password: string):Observable<any> {

    let url=environment.apiEmpleados+"Auth/Login"
    const body={
      userName:user,
      password:password
    }
    const header=new HttpHeaders({'Content-Type':'application/json'});

    return this.http.post(url, body,{headers:header})
  }

  getProfile(authToken:string|null):Observable<Empleado>{

    let url=environment.apiEmpleados+"api/Empleados/PerfilEmpleado"

    const header=new HttpHeaders({'Content-Type':'application/json',
                                  'Authorization':'Bearer '+authToken
    });

    return this.http.get<Empleado>(url,{headers:header})
  }

  getSubordinados(authToken:string|null):Observable<Array<Empleado>>{

    let url=environment.apiEmpleados+"api/Empleados/Subordinados"

    const header=new HttpHeaders({'Content-Type':'application/json',
      'Authorization':'Bearer '+authToken
    });

    return this.http.get<Array<Empleado>>(url,{headers:header})

  }
}
