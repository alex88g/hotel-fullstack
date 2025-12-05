using Microsoft.AspNetCore.Mvc;
using BookifyAPI.Services;
using BookifyAPI.DTOs;

namespace BookifyAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CustomersController : ControllerBase
    {
        private readonly CustomerService _service;

        public CustomersController(CustomerService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var customers = await _service.GetAll();
            return Ok(customers);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CustomerDto dto)
        {
            var customer = await _service.Create(dto);

            if (customer == null)
                return BadRequest("Unable to create customer.");

            return Ok(customer); // simpler and avoids invalid CreatedAtAction
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            bool deleted = await _service.Delete(id);
            return deleted ? NoContent() : NotFound();
        }
    }
}
