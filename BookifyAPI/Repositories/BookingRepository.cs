using BookifyAPI.Data;
using BookifyAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BookifyAPI.Repositories
{
    public class BookingRepository : IBookingRepository
    {
        private readonly BookifyContext _context;

        public BookingRepository(BookifyContext context)
        {
            _context = context;
        }

        // Get all bookings including Customer + Room
        public async Task<IEnumerable<Booking>> GetAll() =>
            await _context.Bookings
                .Include(b => b.Customer)
                .Include(b => b.Room)
                .ToListAsync();

        // Create booking and load relations before returning
        public async Task<Booking> Add(Booking booking)
        {
            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            // ⭐ Load navigation properties so frontend receives full data
            await _context.Entry(booking).Reference(b => b.Customer).LoadAsync();
            await _context.Entry(booking).Reference(b => b.Room).LoadAsync();

            return booking;
        }

        // Check if room is already booked in the selected date range
        public async Task<bool> RoomIsBooked(int roomId, DateTime from, DateTime to)
        {
            return await _context.Bookings.AnyAsync(b =>
                b.RoomId == roomId &&
                (
                    (from >= b.From && from < b.To) ||  // starts during another booking
                    (to > b.From && to <= b.To) ||      // ends during another booking
                    (from <= b.From && to >= b.To)      // wraps around another booking
                )
            );
        }
    }
}
