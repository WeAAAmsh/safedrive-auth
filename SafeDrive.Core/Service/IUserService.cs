using SafeDrive.Core.DTOs;

namespace SafeDrive.Core.Service
{
    public interface IUserService
    {
        Task<UserResponseDto> CreateAccount(CreateUserDto userDto);
        Task<LoginResponseDto> LoginAsync(LoginDto dto);
        Task<LoginResponseDto> ChangePasswordAsync(int userId, ChangePasswordDto dto);
    }
}
