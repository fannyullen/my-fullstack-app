namespace backend.Models;

public class Post
{
    public int Id { get; set; }

    public string Content { get; set; } = string.Empty;
    public DateTime Created { get; set; } = DateTime.UtcNow;

    public int UserId { get; set; }
    public User User { get; set; } = null!;

    public List<Comment> Comments { get; set; } = new();
    public List<Like> Likes { get; set; } = new();
}