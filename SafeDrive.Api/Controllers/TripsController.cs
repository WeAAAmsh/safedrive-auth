using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Service;
using System.Security.Claims;

namespace SafeDrive.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TripsController(
        ITripService tripService) : ControllerBase
    {
        [HttpPost("start")]
        // [Authorize(Roles = "Driver")]
        [Authorize]
        [Authorize(Roles = "Driver")]
        public async Task<ActionResult<TripResponseDto>> StartTrip(
            [FromBody] StartTripDto dto)
        {
            var userId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            if (!int.TryParse(userId, out int driverId) || driverId <= 0)
                return Unauthorized();

            var createdTrip =
                await tripService.StartTripAsync(driverId, dto);

            return StatusCode(
                StatusCodes.Status201Created, createdTrip);
        }

        [HttpPost("{tripId:int}/end")]
        [Authorize]
        [Authorize(Roles = "Driver")]
        public async Task<ActionResult<TripResponseDto>> EndTrip(
    int tripId,
    [FromBody] EndTripDto dto)
        {
            var userId = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            if (!int.TryParse(userId, out int driverId)
                || driverId <= 0)
                return Unauthorized();

            var completedTrip = await tripService.EndTripAsync(
                driverId,
                tripId,
                dto);

            return Ok(completedTrip);
        }
    }
}