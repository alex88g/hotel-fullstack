namespace BookifyAPI.Models
{
    public class Room
    {
        public int Id { get; set; }

        public string Number { get; set; } = string.Empty;

        public int Capacity { get; set; }

        public int HotelId { get; set; }
        public Hotel? Hotel { get; set; }

        public string? ImageUrl { get; set; }  

        public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    }
}
