using DotNetEnv;
using CerealBackend.Services;
using CerealBackend.DataBase;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// --- Adding services to the container ---
// Adding CORS
builder.Services.AddCors(o =>
{
    o.AddPolicy("frontEnd",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173");
            policy.AllowAnyHeader();
            policy.AllowAnyMethod();
        });
});

// Load environment variables from .env
Env.Load();

// Add database context with connection string from environment variable
String connectionString = Environment.GetEnvironmentVariable("DB_CONNECTION_STRING") ??
    throw new InvalidOperationException("DB_CONNECTION_STRING environment variable is not set.");
builder.Services.AddDbContext<CerealDBContext>(options =>
    options.UseNpgsql(
        connectionString
        ));

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddControllers();

// Register services:
var services = builder.Services;
services.AddScoped<ICerealProductService, CerealProductService>();
services.AddScoped<IManufacturerService, ManufacturerService>();
services.AddSingleton<IFilterStore, FilterStore>();

// --- Creating the application ---
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("frontEnd");

app.UseAuthorization();

app.MapControllers();

// Check if the database can be connected to
await using (var scope = app.Services.CreateAsyncScope())
{
    var db = scope.ServiceProvider.GetRequiredService<CerealDBContext>();

    if (!await db.Database.CanConnectAsync())
    {
        throw new InvalidOperationException(
            "The application could not connect to the configured database.");
    }
}

app.Run();
