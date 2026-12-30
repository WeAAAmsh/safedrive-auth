using SafeDrive.Core.DTOs;

namespace SafeDrive.Core.Service;

public interface IAuthService
{
    Task<RegisterResponseDto> RegisterAsync(RegisterDto dto, CancellationToken ct = default);
    Task RequestPasswordResetAsync(ForgotPasswordRequestDto dto, CancellationToken ct = default);
Task ResetPasswordAsync(ResetPasswordRequestDto dto, CancellationToken ct = default);
}