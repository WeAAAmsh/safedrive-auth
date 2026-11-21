var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi

//error1
//builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.

//error2
/*
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
*/



app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
