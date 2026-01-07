using System.Collections.Generic;
using System.Threading.Tasks;
using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface IProductService
{
    Task<IEnumerable<Product>> GetProductsAsync();
    Task<Product?> GetProductAsync(int id);
    Task<Product> CreateProductAsync(Product product);
}
