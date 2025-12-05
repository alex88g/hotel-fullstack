using BookifyAPI.Models;

namespace BookifyAPI.Repositories
{
    public interface IRoomRepository
    {
        Task<IEnumerable<Room>> GetAll();
        Task<Room?> Get(int id);
        Task<Room> Add(Room room);
        Task<bool> Delete(int id);

        // NEW — Update support
        Task<Room?> Update(Room room);
    }
}
