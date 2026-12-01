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
       IValidator<StartTripDto> validator,
       IValidator<EndTripDto> endTripValidator,
       IScoringService scoringService) : ITripService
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
        public async Task<TripResponseDto> EndTripAsync(
int driverId,
int tripId,
EndTripDto dto)
        {
            await endTripValidator.ValidateAndThrowAsync(dto);

            if (tripId <= 0)
                throw new AppExceptions.BadRequestException(
                    "Invalid trip Id");

            return await tripRepository.ExecuteInTransactionAsync(
                async () =>
                {
                    var trip = await tripRepository
                        .GetDriverTripAsync(tripId, driverId);

                    if (trip is null)
                        throw new KeyNotFoundException(
                            "Trip not found");

                    if (trip.Status != TripStatus.InProgress)
                        throw new AppExceptions.ConflictException(
                            "Trip is not in progress");

                    var completed = await tripRepository.CompleteTripAsync(
                        tripId,
                        driverId,
                        dto.DistanceKm,
                        DateTime.UtcNow);

                    if (!completed)
                        throw new AppExceptions.ConflictException(
                            "Trip is not in progress");

                    await scoringService
                        .RecalculateTripAndDriverAsync(tripId);

                    var completedTrip = await tripRepository
                        .GetDriverTripAsync(tripId, driverId)
                        ?? throw new KeyNotFoundException(
                            "Trip not found");

                    return completedTrip.ToDto();
                });
        }
    }
}