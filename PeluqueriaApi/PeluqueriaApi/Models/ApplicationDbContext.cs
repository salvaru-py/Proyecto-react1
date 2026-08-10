using Microsoft.EntityFrameworkCore;

namespace PeluqueriaApi.Models
{
    public class ApplicationDbContext : DbContext
        {
            public ApplicationDbContext(
                DbContextOptions<ApplicationDbContext> options
            ) : base(options)
            {
            }

            protected override void OnModelCreating(ModelBuilder modelBuilder)
            {
                base.OnModelCreating(modelBuilder);

                modelBuilder.Entity<Categoria>()
                    .Property(x => x.Nombre)
                    .HasMaxLength(50);

                modelBuilder.Entity<Servicio>()
                    .Property(x => x.Descripcion)
                    .HasMaxLength(150);
            }

            public DbSet<Categoria> Categorias { get; set; }

            public DbSet<Servicio> Servicios { get; set; }

            public DbSet<Reserva> Reservas { get; set; }
        }
}
