using Microsoft.EntityFrameworkCore;
using SafeDrive.Core.Entities;
using SafeDrive.Core.Repository;
using SafeDrive.Infra.Data;

namespace SafeDrive.Infra.Repository
{
    public class DrivingEventRepository(AppDbContext db)
        : IDrivingEventRepository
    {
        public async Task<Trip?> GetDriverTripAsync(
            int tripId, int driverId)
        {
            return await db.Trips
                .Include(t => t.Driver)
                .FirstOrDefaultAsync(t =>
                t.Id == tripId &&
                t.DriverId == driverId);
        }

        public async Task<DrivingEvent> CreateAsync(
            DrivingEvent drivingEvent)
        {
            await db.DrivingEvents.AddAsync(drivingEvent);
            await db.SaveChangesAsync();

            return drivingEvent;
        }
    }
}