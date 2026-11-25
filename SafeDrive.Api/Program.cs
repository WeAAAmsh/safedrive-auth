using FluentValidation;
using Microsoft.EntityFrameworkCore;
using SafeDrive.Api.Middleware;
using SafeDrive.Core.Repository;
using SafeDrive.Core.Service;
using SafeDrive.Core.Validators;
using SafeDrive.Infra.Data;
using SafeDrive.Api.Hubs;
using SafeDrive.Infra.Repository;
using SafeDrive.Infra.Service;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

//repositories
builder.Services.AddScoped<IScoringRepository, ScoringRepository>();
builder.Services.AddScoped<IUserRepository, UserRepository>();


//services
builder.Services.AddScoped<IScoringService, ScoringService>();
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<ILiveMonitoringService, LiveMonitoringService>();

//database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddSignalR();

//swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//validators
builder.Services.AddValidatorsFromAssemblyContaining<CreateUserDtoValidators>();


//GlobalExecption
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();


var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Run Database Seeder on startup
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await DbSeeder.SeedAsync(db);

}


//GlobalExecption
app.UseExceptionHandler();

app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapHub<MonitoringHub>("/hubs/monitoring");
app.Run();

