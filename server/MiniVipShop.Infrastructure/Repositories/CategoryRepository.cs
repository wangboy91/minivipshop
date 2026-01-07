using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;

namespace MiniVipShop.Infrastructure.Repositories;

public class CategoryRepository : RepositoryBase<Category>, ICategoryRepository
{
    public CategoryRepository(AppDbContext context) : base(context)
    {
    }
}
