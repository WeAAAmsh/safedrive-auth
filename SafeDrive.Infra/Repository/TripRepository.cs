using Npgsql;
using SafeDrive.Core.Exceptions;
using Microsoft.EntityFrameworkCore;
using SafeDrive.Core.Entities;
using SafeDrive.Core.Enums;
using SafeDrive.Core.Repository;
using SafeDrive.Infra.Data;

namespace SafeDrive.Infra.Repository
{
    public class TripRepository(AppDbContext db) : ITripRepository
    {
        public async Task<bool> HasActiveTripAsync(int driverId)
        {
            return await db.Trips.AnyAsync(t =>
                t.DriverId == driverId &&
                t.Status == TripStatus.InProgress);
        }

        public async Task<bool> VehicleExistsAsync(int vehicleId)
        {
            return await db.Vehicles.AnyAsync(v =>
                v.Id == vehicleId);
        }

        public async Task<Trip> StartTripAsync(Trip trip)
        {
            await db.Trips.AddAsync(trip);

            try
            {
                await db.SaveChangesAsync();
            }
            catch (DbUpdateException ex) when (
                ex.InnerException is PostgresException pgEx &&
                pgEx.SqlState == PostgresErrorCodes.UniqueViolation &&
                pgEx.ConstraintName == "IX_Trips_DriverId_InProgress")
            {
                throw new AppExceptions.ConflictException(
                    "Driver already has a trip in progress");
            }

            return await db.Trips
                .Include(t => t.Driver)
                .Include(t => t.Vehicle)
                .FirstAsync(t => t.Id == trip.Id);
        }
    }
}