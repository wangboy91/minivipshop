using System;
using MiniVipShop.Domain.Enums;

namespace MiniVipShop.Domain.Entities;

public class Content
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty; // JSON
    public string Body { get; set; } = string.Empty; // JSON, renamed from Content to Body to avoid class name conflict
    public string Author { get; set; } = string.Empty;
    public ContentStatus Status { get; set; }
    public DateTime PublishDate { get; set; } = DateTime.UtcNow;
}
