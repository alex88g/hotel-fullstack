namespace BookifyAPI.DTOs
{
    public class BookingDto
    {
        public int CustomerId { get; set; }
        public int RoomId { get; set; }
        public DateTime From { get; set; }
        public DateTime To { get; set; }
    }
}
