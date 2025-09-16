using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Venta
    {
        [Key]
        public int Id { get; set; }
        public int IdUsuario { get; set; }
        public int IdProducto { get; set; }
        public int Cantidad { get; set; }

        public Usuarios Usuario { get; set; }
        public Productos Producto { get; set; }

        public decimal TotalProducto => Producto != null ? Cantidad * Producto.PrecioUnitario : 0;

    }
}
