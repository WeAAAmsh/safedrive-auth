using FluentValidation;
using SafeDrive.Core.DTOs;
using SafeDrive.Core.Enums;
using SafeDrive.Core.Exceptions;
using SafeDrive.Core.Mappings;
using SafeDrive.Core.Repository;
using SafeDrive.Core.Service;

namespace SafeDrive.Infra.Service
{
    public class TripService(
        ITripRepository tripRepository,
        IValidator<StartTripDto> validator) : ITripService
    {
        public async Task<TripResponseDto> StartTripAsync(
            int driverId, StartTripDto dto)
        {
            await validator.ValidateAndThrowAsync(dto);

            var hasActiveTrip =
                await tripRepository.HasActiveTripAsync(driverId);

            if (hasActiveTrip)
                throw new AppExceptions.ConflictException(
                    "Driver already has a trip in progress");

            var vehicleExists =
                await tripRepository.VehicleExistsAsync(dto.VehicleId);

            if (!vehicleExists)
                throw new KeyNotFoundException(
                    $"Vehicle with Id {dto.VehicleId} does not exist");

            var trip = dto.ToEntity();

            trip.DriverId = driverId;
            trip.StartedAt = DateTime.UtcNow;
            trip.Status = TripStatus.InProgress;

            var createdTrip =
                await tripRepository.StartTripAsync(trip);

            return createdTrip.ToDto();
        }
    }
}