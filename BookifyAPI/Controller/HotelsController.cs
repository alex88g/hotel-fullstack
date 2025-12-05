using Microsoft.AspNetCore.Mvc;
using BookifyAPI.Services;
using BookifyAPI.DTOs;

namespace BookifyAPI.Controllers
{
    [ApiController]
    [Route("api/hotels")]
    public class HotelsController : ControllerBase
    {
        private readonly HotelService _service;

        public HotelsController(HotelService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll() =>
            Ok(await _service.GetAll());

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var hotel = await _service.Get(id);
            return hotel == null ? NotFound() : Ok(hotel);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] HotelDto dto)
        {
            var hotel = await _service.Create(dto);
            return CreatedAtAction(nameof(Get), new { id = hotel.Id }, hotel);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            bool deleted = await _service.Delete(id);
            return deleted ? NoContent() : NotFound();
        }
    }
}
