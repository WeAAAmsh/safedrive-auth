using SafeDrive.Core.DTOs;

namespace SafeDrive.Core.Service
{
    public interface ITripService
    {
        Task<TripResponseDto> StartTripAsync(
            int driverId, StartTripDto dto);
    }
}