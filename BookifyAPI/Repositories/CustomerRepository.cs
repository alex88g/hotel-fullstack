using BookifyAPI.Data;
using BookifyAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BookifyAPI.Repositories
{
    public class CustomerRepository : ICustomerRepository
    {
        private readonly BookifyContext _context;

        public CustomerRepository(BookifyContext context)
        {
            _context = context;
        }

        // Get all customers including bookings
        public async Task<IEnumerable<Customer>> GetAll() =>
            await _context.Customers
                .Include(c => c.Bookings)
                .ToListAsync();

        // Add a new customer
        public async Task<Customer> Add(Customer customer)
        {
            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();
            return customer;
        }

        // Delete a customer by ID
        public async Task<bool> Delete(int id)
        {
            var customer = await _context.Customers.FindAsync(id);
            if (customer == null)
                return false;

            _context.Customers.Remove(customer);
            await _context.SaveChangesAsync();

            return true;
        }
    }
}
