namespace BookifyAPI.DTOs.Responses
{
    public class RoomResponseDto
    {
        public int Id { get; set; }
        public string Number { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int HotelId { get; set; }
        public string? ImageUrl { get; set; } 
    }
}
