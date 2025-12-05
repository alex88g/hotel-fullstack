using BookifyAPI.DTOs;
using BookifyAPI.DTOs.Responses;
using BookifyAPI.Models;
using BookifyAPI.Repositories;

namespace BookifyAPI.Services
{
    public class CustomerService
    {
        private readonly ICustomerRepository _repository;

        public CustomerService(ICustomerRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<CustomerResponseDto>> GetAll()
        {
            var list = await _repository.GetAll();

            return list.Select(c => new CustomerResponseDto
            {
                Id = c.Id,
                FullName = c.FullName
            });
        }

        public async Task<CustomerResponseDto> Create(CustomerDto dto)
        {
            var customer = new Customer
            {
                FullName = dto.FullName
            };

            customer = await _repository.Add(customer);

            return new CustomerResponseDto
            {
                Id = customer.Id,
                FullName = customer.FullName
            };
        }

        public Task<bool> Delete(int id) => _repository.Delete(id);
    }
}
