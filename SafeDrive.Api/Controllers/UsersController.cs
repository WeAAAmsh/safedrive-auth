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
        //[Authorize] to create JWT
        public async Task<ActionResult<UserResponseDto>> CreateAccount([FromBody] CreateUserDto userDto)
        {
            var createdUser = await userService.CreateAccount(userDto);
            return Ok(createdUser);
        }


        [Route("change-password")]
        [HttpPost]
        //[Authorize] to create JWT
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordDto dto)
        {
            // userId is temp... wait original from JWT in FR-01

            const int userId = 7; //temp ...to test before  JWT

            await userService.ChangePasswordAsync(userId, dto);
            return Ok("Password updated successfully.");
        }
    }
}
