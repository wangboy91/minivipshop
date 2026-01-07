using System.Collections.Generic;
using MiniVipShop.Domain.Enums;

namespace MiniVipShop.Domain.Entities;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty; // JSON
    public string Description { get; set; } = string.Empty; // JSON
    public decimal Price { get; set; }
    public int Stock { get; set; }
    public string? ImageUrl { get; set; }
    public ProductStatus Status { get; set; }
    
    public int CategoryId { get; set; }
    public Category Category { get; set; } = null!;
}
