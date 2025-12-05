using Microsoft.AspNetCore.Mvc;
using BookifyAPI.Services;
using BookifyAPI.DTOs;

namespace BookifyAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BookingsController : ControllerBase
    {
        private readonly BookingService _service;

        public BookingsController(BookingService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var bookings = await _service.GetAll();
            return Ok(bookings);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] BookingDto dto)
        {
            var booking = await _service.Create(dto);

            if (booking == null)
            {
                return BadRequest("Could not create booking. Room may be unavailable or input invalid.");
            }

            return Ok(booking); // simpler and safe
        }
    }
}
