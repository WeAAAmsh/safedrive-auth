using SafeDrive.Core.Entities;

namespace SafeDrive.Core.Repository
{
    public interface ITripRepository
    {
        Task<bool> HasActiveTripAsync(int driverId);

        Task<bool> VehicleExistsAsync(int vehicleId);

        Task<Trip> StartTripAsync(Trip trip);
    }
}