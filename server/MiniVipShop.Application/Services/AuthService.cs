using System;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using MiniVipShop.Application.DTOs.Auth;
using MiniVipShop.Application.Interfaces;
using MiniVipShop.Domain.Entities;
using MiniVipShop.Domain.Enums;
using MiniVipShop.Domain;
using MiniVipShop.Domain.Repositories;

namespace MiniVipShop.Application.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ITokenService _tokenService;

    public AuthService(IUserRepository userRepository, IUnitOfWork unitOfWork, ITokenService tokenService)
    {
        _userRepository = userRepository;
        _unitOfWork = unitOfWork;
        _tokenService = tokenService;
    }

    public async Task<UserDto> RegisterAsync(RegisterDto registerDto)
    {
        if (await UserExists(registerDto.Username)) throw new Exception("Username is taken");

        using var hmac = new HMACSHA512();

        var user = new User
        {
            Id = Guid.NewGuid(),
            Username = registerDto.Username.ToLower(),
            Email = registerDto.Email,
            Role = UserRole.User,
            Status = UserStatus.Active
        };

        var salt = Convert.ToBase64String(hmac.Key);
        var hash = Convert.ToBase64String(hmac.ComputeHash(Encoding.UTF8.GetBytes(registerDto.Password)));
        user.PasswordHash = $"{salt}|{hash}";

        await _userRepository.AddAsync(user);
        await _unitOfWork.CommitAsync();

        return new UserDto
        {
            Username = user.Username,
            Token = _tokenService.CreateToken(user),
            Role = user.Role.ToString()
        };
    }

    public async Task<UserDto> LoginAsync(LoginDto loginDto)
    {
        var users = await _userRepository.FindAsync(x => x.Username == loginDto.Username.ToLower());
        var user = users.FirstOrDefault();

        if (user == null) throw new Exception("Invalid username");

        var parts = user.PasswordHash.Split('|');
        if (parts.Length != 2) throw new Exception("Invalid password format in DB");

        var salt = Convert.FromBase64String(parts[0]);
        var hash = parts[1];

        using var hmac = new HMACSHA512(salt);
        var computedHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(loginDto.Password));
        var computedHashString = Convert.ToBase64String(computedHash);

        if (computedHashString != hash) throw new Exception("Invalid password");

        return new UserDto
        {
            Username = user.Username,
            Token = _tokenService.CreateToken(user),
            Role = user.Role.ToString()
        };
    }

    private async Task<bool> UserExists(string username)
    {
        var users = await _userRepository.FindAsync(x => x.Username == username.ToLower());
        return users.Any();
    }
}
