using BookifyAPI.Data;
using BookifyAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BookifyAPI.Repositories
{
    public class HotelRepository : IHotelRepository
    {
        private readonly BookifyContext _context;

        public HotelRepository(BookifyContext context)
        {
            _context = context;
        }

        // Get all hotels including rooms
        public async Task<IEnumerable<Hotel>> GetAll() =>
            await _context.Hotels
                .Include(h => h.Rooms)
                .ToListAsync();

        // Get a single hotel with rooms
        public async Task<Hotel?> Get(int id) =>
            await _context.Hotels
                .Include(h => h.Rooms)
                .FirstOrDefaultAsync(h => h.Id == id);

        // Add a new hotel
        public async Task<Hotel> Add(Hotel hotel)
        {
            _context.Hotels.Add(hotel);
            await _context.SaveChangesAsync();
            return hotel;
        }

        // Delete a hotel
        public async Task<bool> Delete(int id)
        {
            var hotel = await _context.Hotels.FindAsync(id);
            if (hotel == null)
                return false;

            _context.Hotels.Remove(hotel);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
