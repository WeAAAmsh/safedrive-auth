using SafeDrive.Core.Entities;

namespace SafeDrive.Core.Repository
{
    public interface ITripRepository
    {
        Task<bool> HasActiveTripAsync(int driverId);

        Task<bool> VehicleExistsAsync(int vehicleId);

        Task<Trip> StartTripAsync(Trip trip);
        Task<Trip?> GetDriverTripAsync(
    int tripId, int driverId);

        Task<bool> CompleteTripAsync(
            int tripId,
            int driverId,
            decimal distanceKm,
            DateTime endedAt);

        Task<T> ExecuteInTransactionAsync<T>(
            Func<Task<T>> operation);
    }
}