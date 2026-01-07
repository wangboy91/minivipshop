using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;

namespace MiniVipShop.Infrastructure.Repositories;

public class TranslationRepository : RepositoryBase<Translation>, ITranslationRepository
{
    public TranslationRepository(AppDbContext context) : base(context)
    {
    }
}
