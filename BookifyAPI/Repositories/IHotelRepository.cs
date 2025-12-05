using BookifyAPI.Models;

namespace BookifyAPI.Repositories
{
    public interface IHotelRepository
    {
        Task<IEnumerable<Hotel>> GetAll();
        Task<Hotel?> Get(int id);
        Task<Hotel> Add(Hotel hotel);
        Task<bool> Delete(int id);
    }
}
