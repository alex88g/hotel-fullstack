using BookifyAPI.DTOs;
using BookifyAPI.DTOs.Responses;
using BookifyAPI.Models;

namespace BookifyAPI.Mappers
{
    public static class DTOMapper
    {
        public static RoomResponseDto ToDto(this Room r) =>
            new RoomResponseDto
            {
                Id = r.Id,
                Number = r.Number,
                Capacity = r.Capacity,
                HotelId = r.HotelId,
                ImageUrl = r.ImageUrl
            };

        public static HotelResponseDto ToDto(this Hotel h) =>
            new HotelResponseDto
            {
                Id = h.Id,
                Name = h.Name,
                ImageUrl = h.ImageUrl, 
                Rooms = h.Rooms.Select(r => r.ToDto()).ToList()
            };

        public static CustomerResponseDto ToDto(this Customer c) =>
            new CustomerResponseDto
            {
                Id = c.Id,
                FullName = c.FullName
            };

        public static BookingResponseDto ToDto(this Booking b) =>
            new BookingResponseDto
            {
                Id = b.Id,
                From = b.From,
                To = b.To,
                Customer = b.Customer.ToDto(),
                Room = b.Room.ToDto()
            };
    }
}
