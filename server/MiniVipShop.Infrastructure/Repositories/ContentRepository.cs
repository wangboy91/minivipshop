using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;

namespace MiniVipShop.Infrastructure.Repositories;

public class ContentRepository : RepositoryBase<Content>, IContentRepository
{
    public ContentRepository(AppDbContext context) : base(context)
    {
    }
}
