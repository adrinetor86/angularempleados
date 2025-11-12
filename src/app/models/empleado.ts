
export class Empleado{

  constructor(
  public idEmpleado:number,
  public apellido:string,
  public oficio:string,
  public salario:number,
  public director:number
  ) {}
}

export class Login{

  constructor(
    public username:string,
    public password:string,
  ) {}

}
