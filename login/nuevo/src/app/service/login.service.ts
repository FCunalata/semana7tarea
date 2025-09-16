import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ILoginInterface } from '../Interface/ilogin.interface';
import { IUsuarioInterface } from '../Interface/iusuario.interface';
import { IVentaInterface } from '../Interface/iventa.interface';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private readonly rutaAPI = 'https://localhost:7194/api/usuarios';
  constructor(private http: HttpClient) {}

  login(ilogin: ILoginInterface): Observable<IUsuarioInterface> {
    return this.http.post<IUsuarioInterface>(this.rutaAPI + '/login', ilogin);
  }
  todos_usuarios(): Observable<IUsuarioInterface[]> {
    return this.http.get<IUsuarioInterface[]>(this.rutaAPI);
  }

  private readonly rutaVentas = 'https://localhost:7194/api/ventas';

// y modifica el método así:
obtener_ventas(): Observable<IVentaInterface[]> {
return this.http.get<IVentaInterface[]>(this.rutaVentas);
}
}
