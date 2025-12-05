namespace BookifyAPI.DTOs
{
    public class RoomDto
    {
        public string Number { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int HotelId { get; set; }
        public string? ImageUrl { get; set; } 
    }
}
