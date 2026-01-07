using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Application.DTOs.Order;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface IOrderService
{
    Task<Order> CreateOrderAsync(Guid userId, CreateOrderDto createOrderDto);
    Task<IEnumerable<Order>> GetMyOrdersAsync(Guid userId);
    Task<Order?> GetOrderAsync(Guid id, Guid userId, string role);
    Task<IEnumerable<Order>> GetAllOrdersAsync();
}
