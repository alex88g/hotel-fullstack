using BookifyAPI.Models;

namespace BookifyAPI.Repositories
{
    public interface IBookingRepository
    {
        Task<IEnumerable<Booking>> GetAll();
        Task<Booking> Add(Booking booking);

        // NEW — needed for double-booking validation
        Task<bool> RoomIsBooked(int roomId, DateTime from, DateTime to);
    }
}
