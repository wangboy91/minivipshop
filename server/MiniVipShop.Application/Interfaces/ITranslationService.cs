using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface ITranslationService
{
    Task<IEnumerable<Translation>> GetTranslationsAsync();
    Task<Translation?> GetTranslationAsync(string key);
    Task<Translation> CreateTranslationAsync(Translation translation);
    Task UpdateTranslationAsync(string key, Translation translation);
}
