using System.Security.Cryptography;
using System.Text;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Entities;
using SafeDrive.Core.Exceptions;
using SafeDrive.Core.Security;
using SafeDrive.Core.Service;
using SafeDrive.Infra.Data;

namespace SafeDrive.Infra.Service;

public class AuthService(
    AppDbContext db,
    IPasswordHasher passwordHasher,
    IValidator<RegisterDto> registerValidator,
    IValidator<ForgotPasswordRequestDto> forgotPasswordValidator,
    IValidator<ResetPasswordRequestDto> resetPasswordValidator,
    IEmailSender emailSender,
    IConfiguration config
) : IAuthService
{
    public async Task<RegisterResponseDto> RegisterAsync(RegisterDto dto, CancellationToken ct = default)
    {
        await registerValidator.ValidateAndThrowAsync(dto, ct);

        var normalizedEmail = dto.Email.Trim().ToLowerInvariant();

        var exists = await db.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail, ct);
        if (exists)
            throw new AppExceptions.ConflictException("Email is already registered.");

        var driverRole = await db.Roles.FirstOrDefaultAsync(r => r.Name == "Driver", ct)
            ?? throw new InvalidOperationException("Default role 'Driver' was not found.");

        var user = new User
        {
            FullName = dto.FullName.Trim(),
            Email = normalizedEmail,
            PhoneNumber = dto.PhoneNumber.Trim(),
            PasswordHash = passwordHasher.Hash(dto.Password),
            RoleId = driverRole.Id,
            MustChangePassword = false
        };

        db.Users.Add(user);
        await db.SaveChangesAsync(ct);

        return new RegisterResponseDto(
            user.Id,
            user.FullName,
            user.Email,
            driverRole.Name,
            "Account created successfully."
        );
    }

    public async Task RequestPasswordResetAsync(ForgotPasswordRequestDto dto, CancellationToken ct = default)
    {
        await forgotPasswordValidator.ValidateAndThrowAsync(dto, ct);

        var normalizedEmail = dto.Email.Trim().ToLowerInvariant();
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == normalizedEmail, ct);

        // رسالة موحدة دائماً لمنع كشف الحسابات المسجلة
        if (user is null)
            return;

        var activeTokens = await db.PasswordResetTokens
            .Where(t => t.UserId == user.Id && t.UsedAtUtc == null && t.ExpiresAtUtc > DateTime.UtcNow)
            .ToListAsync(ct);

        foreach (var old in activeTokens)
            old.UsedAtUtc = DateTime.UtcNow;

        var rawToken = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));
        var tokenHash = ComputeSha256(rawToken);

        db.PasswordResetTokens.Add(new PasswordResetToken
        {
            UserId = user.Id,
            TokenHash = tokenHash,
            ExpiresAtUtc = DateTime.UtcNow.AddMinutes(15)
        });

        await db.SaveChangesAsync(ct);

        var baseUrl = config["Frontend:ResetPasswordUrl"] ?? "http://localhost:4200/reset-password";
        var resetLink = $"{baseUrl}?token={Uri.EscapeDataString(rawToken)}";

        var subject = "SafeDrive - Password Reset";
        var body = $"Use the following link to reset your password (valid for 15 minutes):\n{resetLink}";
        try { await emailSender.SendAsync(user.Email, subject, body); } catch (Exception ex) { Console.WriteLine($"Reset email failed: {ex.Message}"); }
    }

    public async Task ResetPasswordAsync(ResetPasswordRequestDto dto, CancellationToken ct = default)
    {
        await resetPasswordValidator.ValidateAndThrowAsync(dto, ct);

        var tokenHash = ComputeSha256(dto.Token.Trim());
        var resetToken = await db.PasswordResetTokens
            .Include(t => t.User)
            .FirstOrDefaultAsync(t => t.TokenHash == tokenHash, ct);

        if (resetToken is null || resetToken.IsUsed || resetToken.IsExpired)
            throw new AppExceptions.BadRequestException("Reset link is invalid or expired.");

        resetToken.User.PasswordHash = passwordHasher.Hash(dto.NewPassword);
        resetToken.UsedAtUtc = DateTime.UtcNow;

        await db.SaveChangesAsync(ct);
    }

    private static string ComputeSha256(string input)
    {
        var bytes = SHA256.HashData(Encoding.UTF8.GetBytes(input));
        return Convert.ToHexString(bytes);
    }
}