using BookifyAPI.DTOs;
using BookifyAPI.DTOs.Responses;
using BookifyAPI.Models;
using BookifyAPI.Repositories;

namespace BookifyAPI.Services
{
    public class HotelService
    {
        private readonly IHotelRepository _repository;

        public HotelService(IHotelRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<HotelResponseDto>> GetAll()
        {
            var list = await _repository.GetAll();

            return list.Select(h => new HotelResponseDto
            {
                Id = h.Id,
                Name = h.Name,
                ImageUrl = h.ImageUrl,             // ← LÄGG TILL
                Rooms = h.Rooms.Select(r => new RoomResponseDto
                {
                    Id = r.Id,
                    Number = r.Number,
                    Capacity = r.Capacity,
                    HotelId = r.HotelId,
                    ImageUrl = r.ImageUrl          // ← LÄGG TILL
                }).ToList()
            });
        }

        public async Task<HotelResponseDto?> Get(int id)
        {
            var h = await _repository.Get(id);
            if (h == null) return null;

            return new HotelResponseDto
            {
                Id = h.Id,
                Name = h.Name,
                ImageUrl = h.ImageUrl,             // ← LÄGG TILL
                Rooms = h.Rooms.Select(r => new RoomResponseDto
                {
                    Id = r.Id,
                    Number = r.Number,
                    Capacity = r.Capacity,
                    HotelId = r.HotelId,
                    ImageUrl = r.ImageUrl          // ← LÄGG TILL
                }).ToList()
            };
        }

        public async Task<HotelResponseDto> Create(HotelDto dto)
        {
            var h = new Hotel
            {
                Name = dto.Name,
                ImageUrl = dto.ImageUrl            // ← SPARA IMAGEURL
            };

            h = await _repository.Add(h);

            return new HotelResponseDto
            {
                Id = h.Id,
                Name = h.Name,
                ImageUrl = h.ImageUrl,
                Rooms = new()
            };
        }

        public Task<bool> Delete(int id) => _repository.Delete(id);
    }
}
