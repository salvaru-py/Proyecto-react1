using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PeluqueriaApi.Models;

namespace PeluqueriaApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ServicioController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ServicioController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var listaServicios = await _context.Servicios
                .AsNoTracking()
                .ToListAsync();

            return Ok(listaServicios);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var servicio = await _context.Servicios
                .AsNoTracking()
                .FirstOrDefaultAsync(s => s.Id == id);

            if (servicio == null)
            {
                return NotFound();
            }

            return Ok(servicio);
        }
    }
}