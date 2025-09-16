import { Component, OnInit } from '@angular/core';
import { IUsuarioInterface } from '../../Interface/iusuario.interface';
import { IVentaInterface } from '../../Interface/iventa.interface';
import { LoginService } from '../../service/login.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard.component',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  lista_usaurio: IUsuarioInterface[] = [];
  lista_ventas: IVentaInterface[] = [];

  // ✅ NUEVO: agrupadas por cliente
  ventasAgrupadas: {
    cliente: string;
    ventas: IVentaInterface[];
  }[] = [];

  constructor(private usuariosServicio: LoginService) {}

  ngOnInit(): void {
    this.usuariosServicio.todos_usuarios().subscribe((lista) => {
      this.lista_usaurio = lista;
    });

    this.usuariosServicio.obtener_ventas().subscribe((ventas) => {
      console.table(ventas);
      this.lista_ventas = ventas;

      // ✅ Agrupar ventas por cliente
      const agrupadas: { [cliente: string]: IVentaInterface[] } = {};

      for (const venta of ventas) {
        const nombreCompleto = `${venta.usuario.nombre} ${venta.usuario.apellido}`;

        if (!agrupadas[nombreCompleto]) {
          agrupadas[nombreCompleto] = [];
        }

        agrupadas[nombreCompleto].push(venta);
      }

      // Convertir el objeto agrupado en un array para iterar en el HTML
      this.ventasAgrupadas = Object.keys(agrupadas).map((cliente) => ({
        cliente,
        ventas: agrupadas[cliente],
      }));
    });
  }

  imprimir() {
    const html = document.getElementById('area_imprimir')?.innerHTML;
    const ventana = window.open('', '', 'height=600, width=900');
    ventana?.document.open();
    ventana?.document.write(`
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>Impresión</title>
        <style>
          @media print {
            button {
              display: none;
            }
          }
          @page {
            size: A4 portrait;
            margin: 12mm;
          }
        </style>
      </head>
      <body onload="window.print(); window.close();">
        ${html}
      </body>
      </html>
    `);
  }

  trackById(index: number, item: IVentaInterface): number {
    return item.id;
  }
}
