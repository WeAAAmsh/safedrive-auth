using Hangfire;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using SafeDrive.Core.Enums;
using SafeDrive.Core.Service;
using SafeDrive.Infra.Data;

namespace SafeDrive.Infra.Jobs;

public class NightlyScoringJob(
    IScoringService scoringService,
    IHighRiskNotifier highRiskNotifier,
    AppDbContext db,
    ILogger<NightlyScoringJob> logger)
{
    [AutomaticRetry(Attempts = 3)]
    public async Task ExecuteAsync()
    {
        logger.LogInformation("Starting nightly driver scoring recalculation...");

        await scoringService.RecalculateAllDriversAsync();

        var highRiskDriverIds = await db.Users
            .AsNoTracking()
            .Where(u => u.IsActive && u.Role != null && u.Role.Name == "Driver" && u.RiskLevel == RiskLevel.High)
            .Select(u => u.Id)
            .ToListAsync();

        await highRiskNotifier.NotifyHighRiskDriversAsync(highRiskDriverIds);

        logger.LogInformation("Nightly driver scoring job completed successfully.");
    }
}
