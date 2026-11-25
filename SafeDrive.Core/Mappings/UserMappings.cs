using SafeDrive.Core.DTOs;
using SafeDrive.Core.Entities;

namespace SafeDrive.Core.Mappings
{
    public static class UserMappings
    {
        public static UserResponseDto ToDto(this User user)
        {
            return new UserResponseDto(user.FullName, user.Email, user.PhoneNumber, user.PhotoUrl, user.Role?.Name??string.Empty, user.JoinedAt, user.CurrentScore, user.RiskLevel);

        }

        public static User ToEntity(this CreateUserDto dto)
        {
            return new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                PhoneNumber = dto.PhoneNumber,
                PasswordHash = dto.Password,
                RoleId= dto.RoleId,
                LicenceNumber= dto.LicenceNumber,
            };
        }
    }
}
