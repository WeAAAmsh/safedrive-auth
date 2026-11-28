using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Service;

namespace SafeDrive.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController(IUserService userService) : ControllerBase
    {

        [Route("createAccount")]
        [HttpPost]
        [Authorize]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<UserResponseDto>> CreateAccount([FromBody] CreateUserDto userDto)
        {
            var createdUser = await userService.CreateAccount(userDto);
            return Ok(createdUser);
        }


        [Route("ChangePassword")]
        [HttpPost]
        [Authorize(Policy = "AnyAuthenticated")]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordDto dto)
        {
            var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(userIdClaim, out var userId))
                return Unauthorized();

            var result = await userService.ChangePasswordAsync(userId, dto);
            return Ok(result);
        }


        [HttpPost("login")]
        public async Task<ActionResult<LoginResponseDto>> Login([FromBody] LoginDto dto)
        {
            var result = await userService.LoginAsync(dto);
            return Ok(result);
        }

    }
}
