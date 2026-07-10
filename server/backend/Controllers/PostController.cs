using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace backend.Controllers;

[ApiController]
[Route("api/posts")]
public class PostsController : ControllerBase
{
    private readonly AppDbContext _context;

    public PostsController(AppDbContext context)
    {
        _context = context;
    }

    // Skapa inlägg
    [Authorize]
    [HttpPost]
    public IActionResult Create(CreatePostDto dto)
    {
        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!
        );

        var post = new Post
        {
            Content = dto.Content,
            UserId = userId
        };

        _context.Posts.Add(post);
        _context.SaveChanges();

        return Ok(post);
    }

    // Globalt feed (alla inlägg)
    [HttpGet("feed")]
    public IActionResult GetFeed()
    {
        var posts = _context.Posts
            .Include(p => p.User)
            .OrderByDescending(p => p.Created)
            .Select(p => new
            {
                p.Id,
                p.Content,
                p.Created,
                User = new
                {
                    p.User.Id,
                    p.User.Username
                }
            })
            .ToList();

        return Ok(posts);
    }

    // Inlägg för specifik användare
    [HttpGet("user/{userId}")]
    public IActionResult GetUserPosts(int userId)
    {
        var posts = _context.Posts
            .Where(p => p.UserId == userId)
            .OrderByDescending(p => p.Created)
            .ToList();

        return Ok(posts);
    }

    // Radera eget inlägg
    [Authorize]
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var userId = int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!
        );

        var post = _context.Posts.FirstOrDefault(p => p.Id == id);

        if (post == null)
            return NotFound();

        if (post.UserId != userId)
            return Forbid();

        _context.Posts.Remove(post);
        _context.SaveChanges();

        return Ok("Post deleted");
    }
}
