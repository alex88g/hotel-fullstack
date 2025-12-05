namespace BookifyAPI.Models
{
    public class Booking
    {
        public int Id { get; set; }

        // Foreign Keys
        public int CustomerId { get; set; }
        public Customer Customer { get; set; } = null!;

        public int RoomId { get; set; }
        public Room Room { get; set; } = null!;

        // Booking dates
        public DateTime From { get; set; }
        public DateTime To { get; set; }
    }
}
