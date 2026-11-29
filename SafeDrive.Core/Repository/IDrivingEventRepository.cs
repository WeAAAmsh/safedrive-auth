using SafeDrive.Core.Entities;

namespace SafeDrive.Core.Repository
{
    public interface IDrivingEventRepository
    {
        Task<Trip?> GetDriverTripAsync(int tripId, int driverId);

        Task<DrivingEvent> CreateAsync(DrivingEvent drivingEvent);
    }
}