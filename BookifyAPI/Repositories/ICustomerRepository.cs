using BookifyAPI.Models;

namespace BookifyAPI.Repositories
{
    public interface ICustomerRepository
    {
        Task<IEnumerable<Customer>> GetAll();
        Task<Customer> Add(Customer customer);
        Task<bool> Delete(int id);
    }
}
