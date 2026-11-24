using SafeDrive.Core.DTOs;

namespace SafeDrive.Core.Service
{
    public interface IUserService
    {
        Task<UserResponseDto> CreateAccount(CreateUserDto userDto);
        Task ChangePasswordAsync(int userId, ChangePasswordDto dto);

    }
}
