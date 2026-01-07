using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using MiniVipShop.Application.DTOs.Auth;
using MiniVipShop.Application.Interfaces;

namespace MiniVipShop.API.Controllers;

public class AuthController : BaseApiController
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<UserDto>> Register(RegisterDto registerDto)
    {
        try
        {
            return await _authService.RegisterAsync(registerDto);
        }
        catch (System.Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("login")]
    public async Task<ActionResult<UserDto>> Login(LoginDto loginDto)
    {
        try
        {
            return await _authService.LoginAsync(loginDto);
        }
        catch (System.Exception ex)
        {
            return Unauthorized(ex.Message);
        }
    }
}
