namespace SafeDrive.Core.DTOs;

public record RegisterDto(
    string FullName,
    string Email,
    string PhoneNumber,
    string Password,
    string ConfirmPassword
);

public record RegisterResponseDto(
    int UserId,
    string FullName,
    string Email,
    string Role,
    string Message
);