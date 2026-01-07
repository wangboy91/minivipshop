using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;

namespace MiniVipShop.Infrastructure.Repositories;

public class OrderRepository : RepositoryBase<Order>, IOrderRepository
{
    public OrderRepository(AppDbContext context) : base(context)
    {
    }
}
