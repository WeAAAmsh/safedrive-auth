namespace SafeDrive.Core.DTOs;

public record ForgotPasswordRequestDto(string Email);

public record ResetPasswordRequestDto(
    string Token,
    string NewPassword,
    string ConfirmNewPassword
);