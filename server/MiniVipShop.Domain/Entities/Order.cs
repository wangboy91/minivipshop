using System;
using System.Collections.Generic;
using MiniVipShop.Domain.Enums;

namespace MiniVipShop.Domain.Entities;

public class Order
{
    public Guid Id { get; set; }
    public string OrderNo { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public decimal TotalAmount { get; set; }
    public OrderStatus Status { get; set; }
    public string PaymentMethod { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    public ICollection<OrderItem> Items { get; set; } = new List<OrderItem>();
}
