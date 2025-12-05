namespace BookifyAPI.DTOs.Responses
{
    public class BookingResponseDto
    {
        public int Id { get; set; }

        public CustomerResponseDto Customer { get; set; } = null!;
        public RoomResponseDto Room { get; set; } = null!;

        public DateTime From { get; set; }
        public DateTime To { get; set; }
    }
}
