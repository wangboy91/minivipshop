using System;

namespace MiniVipShop.Domain.Entities;

public class OrderItem
{
    public int Id { get; set; }
    public Guid OrderId { get; set; }
    public Order Order { get; set; } = null!;
    
    public int ProductId { get; set; }
    public Product? Product { get; set; } // Optional relation in case product is deleted
    
    public string ProductName { get; set; } = string.Empty; // Snapshot
    public decimal Price { get; set; } // Snapshot
    public int Quantity { get; set; }
}
