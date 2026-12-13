using SafeDrive.Core.DTOs;

namespace SafeDrive.Core.Service
{
    public interface IDrivingEventService
    {
        Task<DrivingEventResponseDto> CreateAsync(
            int driverId, CreateDrivingEventDto dto);
        Task<DrivingEventResponseDto> DisputeAsync(
    int driverId,
    int eventId,
    DisputeDrivingEventDto dto);
    }
}