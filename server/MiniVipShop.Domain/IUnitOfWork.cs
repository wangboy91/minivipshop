using System;
using System.Threading.Tasks;

namespace MiniVipShop.Domain;

public interface IUnitOfWork : IDisposable
{
    Task<int> CommitAsync();
}
