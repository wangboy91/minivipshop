using MiniVipShop.Domain.Entities;

namespace MiniVipShop.Application.Interfaces;

public interface ITokenService
{
    string CreateToken(User user);
}
