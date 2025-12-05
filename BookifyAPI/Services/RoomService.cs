using BookifyAPI.DTOs;
using BookifyAPI.DTOs.Responses;
using BookifyAPI.Models;
using BookifyAPI.Repositories;

namespace BookifyAPI.Services
{
    public class RoomService
    {
        private readonly IRoomRepository _repository;

        public RoomService(IRoomRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<RoomResponseDto>> GetAll()
        {
            var list = await _repository.GetAll();

            return list.Select(r => new RoomResponseDto
            {
                Id = r.Id,
                Number = r.Number,
                Capacity = r.Capacity,
                HotelId = r.HotelId,
                ImageUrl = r.ImageUrl      // ← LÄGG TILL
            });
        }

        public async Task<RoomResponseDto?> Get(int id)
        {
            var r = await _repository.Get(id);
            if (r == null) return null;

            return new RoomResponseDto
            {
                Id = r.Id,
                Number = r.Number,
                Capacity = r.Capacity,
                HotelId = r.HotelId,
                ImageUrl = r.ImageUrl      // ← LÄGG TILL
            };
        }

        public async Task<RoomResponseDto> Create(RoomDto dto)
        {
            var r = new Room
            {
                Number = dto.Number,
                Capacity = dto.Capacity,
                HotelId = dto.HotelId,
                ImageUrl = dto.ImageUrl     // ← SPARA IMAGEURL
            };

            r = await _repository.Add(r);

            return new RoomResponseDto
            {
                Id = r.Id,
                Number = r.Number,
                Capacity = r.Capacity,
                HotelId = r.HotelId,
                ImageUrl = r.ImageUrl
            };
        }

        public async Task<RoomResponseDto?> Update(int id, RoomDto dto)
        {
            var existing = await _repository.Get(id);
            if (existing == null) return null;

            existing.Number = dto.Number;
            existing.Capacity = dto.Capacity;
            existing.HotelId = dto.HotelId;
            existing.ImageUrl = dto.ImageUrl;  // ← UPPDATERA IMAGEURL

            var updated = await _repository.Update(existing);

            return new RoomResponseDto
            {
                Id = updated.Id,
                Number = updated.Number,
                Capacity = updated.Capacity,
                HotelId = updated.HotelId,
                ImageUrl = updated.ImageUrl
            };
        }

        public Task<bool> Delete(int id) => _repository.Delete(id);
    }
}
