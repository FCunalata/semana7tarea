export interface IVentaInterface {
  id: number;
  idUsuario: number;
  idProducto: number;
  cantidad: number;

  // Relación con Usuario
  usuario: {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
  };

  // Relación con Producto
  producto: {
    idProducto: number;
    descripcion: string;
    precioUnitario: number;
  };

  // Este campo viene calculado desde el backend
  totalProducto: number;
}
