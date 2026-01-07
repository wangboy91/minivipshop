using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface ICategoryService
{
    Task<IEnumerable<Category>> GetCategoriesAsync();
    Task<Category?> GetCategoryAsync(int id);
    Task<Category> CreateCategoryAsync(Category category);
    Task UpdateCategoryAsync(int id, Category category);
    Task DeleteCategoryAsync(int id);
}
