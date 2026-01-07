using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface IContentService
{
    Task<IEnumerable<Content>> GetContentsAsync();
    Task<Content?> GetContentAsync(int id);
    Task<Content> CreateContentAsync(Content content);
    Task UpdateContentAsync(int id, Content content);
    Task DeleteContentAsync(int id);
}
