using TaskManagement.Application.DTOs;

namespace TaskManagement.Application.Interfaces;

public record AuthResponseDto(string Token, string Username, string Email);
public record LoginDto(string Email, string Password);
public record RegisterDto(string Username, string Email, string Password);

public interface IAuthService
{
    Task<AuthResponseDto?> RegisterAsync(RegisterDto dto);
    Task<AuthResponseDto?> LoginAsync(LoginDto dto);
}