using BookifyAPI.Data;
using BookifyAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BookifyAPI.Repositories
{
    public class RoomRepository : IRoomRepository
    {
        private readonly BookifyContext _context;

        public RoomRepository(BookifyContext context)
        {
            _context = context;
        }

        // Get all rooms with hotel + bookings
        public async Task<IEnumerable<Room>> GetAll() =>
            await _context.Rooms
                .Include(r => r.Hotel)
                .Include(r => r.Bookings)
                .ToListAsync();

        // Get single room
        public async Task<Room?> Get(int id) =>
            await _context.Rooms
                .Include(r => r.Hotel)
                .Include(r => r.Bookings)
                .FirstOrDefaultAsync(r => r.Id == id);

        // Add new room
        public async Task<Room> Add(Room room)
        {
            _context.Rooms.Add(room);
            await _context.SaveChangesAsync();
            return room;
        }

        // UPDATE room
        public async Task<Room?> Update(Room room)
        {
            var existing = await _context.Rooms.FindAsync(room.Id);
            if (existing == null)
                return null;

            existing.Number = room.Number;
            existing.Capacity = room.Capacity;
            existing.HotelId = room.HotelId;

            await _context.SaveChangesAsync();
            return existing;
        }

        // Delete room
        public async Task<bool> Delete(int id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room == null)
                return false;

            _context.Rooms.Remove(room);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
