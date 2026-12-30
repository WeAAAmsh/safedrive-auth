using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;

const string ApiUrl = "https://localhost:7143";
const string Email = "driver1@safedrive.com";   // demo driver from the seed data
const string Password = "Driver@123";

// A tiny local server that the Angular "Simulate" button can call.
if (args.Length > 0 && args[0] == "serve")
{
    var builder = WebApplication.CreateBuilder();
    builder.WebHost.UseUrls("http://localhost:5099");
    builder.Services.AddCors(options => options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:4200", "https://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod()));

    var app = builder.Build();
    app.UseCors();

    var running = false;

    app.MapGet("/status", () => new { running });

    app.MapPost("/start", (string? profile, int? count) =>
    {
        if (running)
            return Results.Conflict(new { message = "A simulation is already running" });

        running = true;
        _ = Task.Run(async () =>
        {
            try { await RunSimulationAsync(profile ?? "risky", count ?? 10, 1); }
            finally { running = false; }
        });
        return Results.Accepted();
    });

    Console.WriteLine("Simulator server is ready on http://localhost:5099");
    app.Run();
    return;
}

var profileArg = args.Length > 0 ? args[0].ToLower() : "risky";
var eventCountArg = args.Length > 1 ? int.Parse(args[1]) : 15;
var vehicleIdArg = args.Length > 2 ? int.Parse(args[2]) : 1;
await RunSimulationAsync(profileArg, eventCountArg, vehicleIdArg);

async Task RunSimulationAsync(string profile, int eventCount, int vehicleId)
{
    var risky = profile == "risky";
    var delayMs = risky ? 2000 : 5000;   // risky driver = more events
    var rnd = new Random();
    using var http = new HttpClient { BaseAddress = new Uri(ApiUrl) };

    // 1) Log in as a driver
    var loginRes = await http.PostAsJsonAsync("/api/Users/login", new { email = Email, password = Password });
    if (!loginRes.IsSuccessStatusCode)
    {
        Console.WriteLine($"Login failed: {(int)loginRes.StatusCode}");
        return;
    }
    var loginJson = await loginRes.Content.ReadFromJsonAsync<JsonElement>();
    var token = loginJson.GetProperty("token").GetString();
    http.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);
    Console.WriteLine($"Logged in as {Email} ({profile} profile)");

    // 2) Start a trip
    var startRes = await http.PostAsJsonAsync("/api/Trips/start", new { vehicleId });
    if (!startRes.IsSuccessStatusCode)
    {
        Console.WriteLine($"Start trip failed: {(int)startRes.StatusCode} {await startRes.Content.ReadAsStringAsync()}");
        return;
    }
    var tripJson = await startRes.Content.ReadFromJsonAsync<JsonElement>();
    var tripId = tripJson.TryGetProperty("id", out var idEl)
        ? idEl.GetInt32()
        : tripJson.GetProperty("tripId").GetInt32();
    Console.WriteLine($"Trip {tripId} started");

    // 3) Send events every few seconds, moving around Amman
    double lat = 31.9539, lng = 35.9106;
    for (var i = 1; i <= eventCount; i++)
    {
        // types: 1 Speeding, 2 HarshBraking, 3 HarshAcceleration, 4 SharpTurn, 5 PhoneUse
        var type = Pick(new[] { 1, 2, 3, 4, 5 }, new[] { 35, 20, 15, 10, 20 });
        // severity: 1 Low, 2 Medium, 3 High
        var severity = risky
            ? Pick(new[] { 1, 2, 3 }, new[] { 40, 35, 25 })
            : Pick(new[] { 1, 2, 3 }, new[] { 80, 18, 2 });

        var speed = type == 1 ? rnd.Next(90, 141) : rnd.Next(30, 91);
        lat += (rnd.NextDouble() - 0.5) * 0.02;
        lng += (rnd.NextDouble() - 0.5) * 0.02;

        var res = await http.PostAsJsonAsync("/api/DrivingEvents", new
        {
            tripId,
            type,
            severity,
            speedKmh = speed,
            latitude = Math.Round(lat, 6),
            longitude = Math.Round(lng, 6),
            occurredAt = DateTime.UtcNow
        });
        Console.WriteLine($"[{i}/{eventCount}] type={type} severity={severity} speed={speed} -> {(int)res.StatusCode}");
        await Task.Delay(delayMs);
    }

    // 4) End the trip with a random distance
    var distanceKm = Math.Round((decimal)(rnd.NextDouble() * 30 + 5), 2);
    var endRes = await http.PostAsJsonAsync($"/api/Trips/{tripId}/end", new { distanceKm });
    Console.WriteLine($"Trip ended ({distanceKm} km) -> {(int)endRes.StatusCode}");

    // Picks one value randomly, using weights (a bigger weight = more likely)
    int Pick(int[] values, int[] weights)
    {
        var roll = rnd.Next(weights.Sum());
        for (var i = 0; i < values.Length; i++)
        {
            roll -= weights[i];
            if (roll < 0) return values[i];
        }
        return values[^1];
    }
}