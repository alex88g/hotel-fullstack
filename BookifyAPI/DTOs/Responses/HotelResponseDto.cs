namespace BookifyAPI.DTOs.Responses
{
    public class HotelResponseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;

    public string? ImageUrl { get; set; } 

    public List<RoomResponseDto> Rooms { get; set; } = new();
}

}
