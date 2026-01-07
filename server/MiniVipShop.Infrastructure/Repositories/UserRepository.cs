using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;

namespace MiniVipShop.Infrastructure.Repositories;

public class UserRepository : RepositoryBase<User>, IUserRepository
{
    public UserRepository(AppDbContext context) : base(context)
    {
    }
}
