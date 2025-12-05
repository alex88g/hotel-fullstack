namespace BookifyAPI.Models
{
    public class Hotel
    {
        public int Id { get; set; }

        public string Name { get; set; } = string.Empty;

        public string? ImageUrl { get; set; }  

        public ICollection<Room> Rooms { get; set; } = new List<Room>();
    }
}
