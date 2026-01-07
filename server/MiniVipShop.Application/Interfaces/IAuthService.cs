using System.Threading.Tasks;
using MiniVipShop.Application.DTOs.Auth;

namespace MiniVipShop.Application.Interfaces;

public interface IAuthService
{
    Task<UserDto> RegisterAsync(RegisterDto registerDto);
    Task<UserDto> LoginAsync(LoginDto loginDto);
}
