using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Productos
    {
            [Key]
            public int IdProducto { get; set; }
            public string Descripcion { get; set; }
            public decimal PrecioUnitario { get; set; }       

    }
}
