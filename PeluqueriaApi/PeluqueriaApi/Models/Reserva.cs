namespace PeluqueriaApi.Models
{
    public class Reserva
    {
        public int Id { get; set; }

        public string Cliente { get; set; } = string.Empty;

        public string Telefono { get; set; } = string.Empty;

        public string Correo { get; set; } = string.Empty;

        public DateTime Fecha { get; set; }

        public string Hora { get; set; } = string.Empty;

        public int ServicioId { get; set; }

        public Servicio? Servicio { get; set; }
    }
}
