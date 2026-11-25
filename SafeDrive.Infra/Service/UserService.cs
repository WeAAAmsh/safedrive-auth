using FluentValidation;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Exceptions;
using SafeDrive.Core.Mappings;
using SafeDrive.Core.Repository;
using SafeDrive.Core.Service;

namespace SafeDrive.Infra.Service
{
    public class UserService(IUserRepository userRepository, IValidator<CreateUserDto> validator, IValidator<ChangePasswordDto> changePasswordValidator) :IUserService
    {
        public async Task<UserResponseDto> CreateAccount(CreateUserDto userDto)
        {
            // validate using validators file to validate DTO =>CreateUserDto
            await validator.ValidateAndThrowAsync(userDto);

            // email is uique??
            var StandardizingEmailFormat = userDto.Email.Trim().ToLower();
            var existingUser = await userRepository.GetByEmail(StandardizingEmailFormat);
            if (existingUser is not null)
                throw new AppExceptions.ConflictException("Email is already registered");

            // check if role exists in DB before saving
            var roleExists = await userRepository.RoleExistsAsync(userDto.RoleId);
            if (!roleExists)
                throw new KeyNotFoundException($"Role with Id {userDto.RoleId} does not exist");

            // DTOuser to Entity to save new User in DB
            var user = userDto.ToEntity();

            user.Email = StandardizingEmailFormat;
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(userDto.Password);
            user.IsActive = true;
            user.JoinedAt = DateTime.UtcNow;

            //save new user data in DB ===== User Done====== then go to repo to create really
            var createdUser = await userRepository.CreateAccount(user);

            // return userRes..Dto to user UI
            return createdUser.ToDto();
        }


        public async Task ChangePasswordAsync(int userId, ChangePasswordDto dto)
        {
            await changePasswordValidator.ValidateAndThrowAsync(dto);

            var user = await userRepository.GetByIdAsync(userId)
                ?? throw new KeyNotFoundException("User not found");

            var isCurrentPasswordValid = BCrypt.Net.BCrypt.Verify(dto.CurrentPassword, user.PasswordHash);
            if (!isCurrentPasswordValid)
                throw new UnauthorizedAccessException("Current password is incorrect");

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);
            user.MustChangePassword = false;

            await userRepository.UpdateAsync(user);
        }
    }
}
