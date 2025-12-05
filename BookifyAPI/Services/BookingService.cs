using BookifyAPI.DTOs;
using BookifyAPI.DTOs.Responses;
using BookifyAPI.Models;
using BookifyAPI.Repositories;

namespace BookifyAPI.Services
{
    public class BookingService
    {
        private readonly IBookingRepository _repository;

        public BookingService(IBookingRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<BookingResponseDto>> GetAll()
        {
            var list = await _repository.GetAll();

            return list.Select(b => new BookingResponseDto
            {
                Id = b.Id,
                From = b.From,
                To = b.To,
                Customer = new CustomerResponseDto
                {
                    Id = b.Customer.Id,
                    FullName = b.Customer.FullName
                },
                Room = new RoomResponseDto
                {
                    Id = b.Room.Id,
                    Number = b.Room.Number,
                    Capacity = b.Room.Capacity,
                    HotelId = b.Room.HotelId
                }
            });
        }

        public async Task<BookingResponseDto?> Create(BookingDto dto)
        {
            bool taken = await _repository.RoomIsBooked(dto.RoomId, dto.From, dto.To);
            if (taken) return null;

            var booking = new Booking
            {
                CustomerId = dto.CustomerId,
                RoomId = dto.RoomId,
                From = dto.From,
                To = dto.To
            };

            booking = await _repository.Add(booking);

            return new BookingResponseDto
            {
                Id = booking.Id,
                From = booking.From,
                To = booking.To,
                Customer = new CustomerResponseDto
                {
                    Id = booking.Customer.Id,
                    FullName = booking.Customer.FullName
                },
                Room = new RoomResponseDto
                {
                    Id = booking.Room.Id,
                    Number = booking.Room.Number,
                    Capacity = booking.Room.Capacity,
                    HotelId = booking.Room.HotelId
                }
            };
        }
    }
}
