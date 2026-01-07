using Microsoft.EntityFrameworkCore;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Application.Services;
using MiniVipShop.Domain;
using MiniVipShop.Domain.Repositories;
using MiniVipShop.Infrastructure.Data;
using MiniVipShop.Infrastructure.Repositories;
using MiniVipShop.Infrastructure.Services;
using MiniVipShop.Infrastructure.UnitOfWork;

namespace MiniVipShop.API.Extensions;

public static class ApplicationServiceExtensions
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services, IConfiguration config)
    {
        // DB Context
        services.AddDbContext<AppDbContext>(options =>
            options.UseNpgsql(config.GetConnectionString("DefaultConnection")));

        // Infrastructure Services
        services.AddScoped<IUnitOfWork, UnitOfWork>();
        // services.AddScoped(typeof(IRepositoryBase<>), typeof(RepositoryBase<>));
        services.AddScoped<ITokenService, TokenService>();

        // Domain Repositories
        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<ICategoryRepository, CategoryRepository>();
        services.AddScoped<IOrderRepository, OrderRepository>();
        services.AddScoped<IContentRepository, ContentRepository>();
        services.AddScoped<ITranslationRepository, TranslationRepository>();

        // Application Services
        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IProductService, ProductService>();
        services.AddScoped<ICategoryService, CategoryService>();
        services.AddScoped<IOrderService, OrderService>();
        services.AddScoped<IContentService, ContentService>();
        services.AddScoped<ITranslationService, TranslationService>();

        return services;
    }
}
