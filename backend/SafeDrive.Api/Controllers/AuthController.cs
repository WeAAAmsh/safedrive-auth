using Microsoft.AspNetCore.Mvc;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Service;

namespace SafeDrive.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<ActionResult<RegisterResponseDto>> Register(
        [FromBody] RegisterDto dto,
        CancellationToken ct
    )
    {
        var result = await authService.RegisterAsync(dto, ct);
        return StatusCode(StatusCodes.Status201Created, result);
    }

    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword(
        [FromBody] ForgotPasswordRequestDto dto,
        CancellationToken ct
    )
    {
        await authService.RequestPasswordResetAsync(dto, ct);
        return Ok(new { message = "If an account exists for this email, a reset link has been sent." });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(
        [FromBody] ResetPasswordRequestDto dto,
        CancellationToken ct
    )
    {
        await authService.ResetPasswordAsync(dto, ct);
        return Ok(new { message = "Password has been reset successfully." });
    }
}