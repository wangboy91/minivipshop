using System.Collections.Generic;

namespace MiniVipShop.Application.DTOs.Order;

public class CreateOrderDto
{
    public List<OrderItemDto> Items { get; set; } = new();
    public string PaymentMethod { get; set; } = string.Empty;
}

public class OrderItemDto
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
}
