using System.Collections.Generic;
using MiniVipShop.Domain.Enums;

namespace MiniVipShop.Domain.Entities;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty; // JSON: { "zh": "...", "en": "..." }
    public CategoryType Type { get; set; }
    public int? ParentId { get; set; }
    public Category? Parent { get; set; }
    public ICollection<Category> Children { get; set; } = new List<Category>();
    public ICollection<Product> Products { get; set; } = new List<Product>();
}
