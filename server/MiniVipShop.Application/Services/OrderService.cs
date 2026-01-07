using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Application.DTOs.Order;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Enums;
using MiniVipShop.Domain;
using MiniVipShop.Domain.Repositories;

namespace MiniVipShop.Application.Services;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly IProductRepository _productRepository;
    private readonly IUnitOfWork _unitOfWork;

    public OrderService(IOrderRepository orderRepository, IProductRepository productRepository, IUnitOfWork unitOfWork)
    {
        _orderRepository = orderRepository;
        _productRepository = productRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Order> CreateOrderAsync(Guid userId, CreateOrderDto createOrderDto)
    {
        var order = new Order
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            OrderNo = DateTime.Now.ToString("yyyyMMddHHmmss") + new Random().Next(100, 999),
            Status = OrderStatus.Pending,
            PaymentMethod = createOrderDto.PaymentMethod,
            CreatedAt = DateTime.UtcNow,
            Items = new List<OrderItem>()
        };

        decimal total = 0;

        foreach (var itemDto in createOrderDto.Items)
        {
            var product = await _productRepository.GetByIdAsync(itemDto.ProductId);
            if (product == null) throw new Exception($"Product {itemDto.ProductId} not found");

            var orderItem = new OrderItem
            {
                ProductId = product.Id,
                ProductName = product.Name, // Snapshot
                Price = product.Price,
                Quantity = itemDto.Quantity
            };

            order.Items.Add(orderItem);
            total += orderItem.Price * orderItem.Quantity;
        }

        order.TotalAmount = total;

        await _orderRepository.AddAsync(order);
        await _unitOfWork.CommitAsync();

        return order;
    }

    public async Task<IEnumerable<Order>> GetMyOrdersAsync(Guid userId)
    {
        return await _orderRepository.FindAsync(x => x.UserId == userId);
    }

    public async Task<Order?> GetOrderAsync(Guid id, Guid userId, string role)
    {
        var order = await _orderRepository.GetByIdAsync(id);

        if (order == null) return null;

        if (order.UserId != userId && role != "Admin") return null;

        return order;
    }

    public async Task<IEnumerable<Order>> GetAllOrdersAsync()
    {
        return await _orderRepository.GetAllAsync();
    }
}
