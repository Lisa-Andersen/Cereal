using CerealBackend.DataBase;
using CerealBackend.Dtos;
using CerealBackend.Models;
using CerealBackend.Services;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Test.Services;

[TestClass]
public sealed class CerealProductServiceTests
{
    [TestMethod]
    public async Task GetAllAsync_ReturnsEmptyListWhenThereAreNoProducts()
    {
        // Arrange
        await using var db = CreateDbContext();
        var service = new CerealProductService(db, new FilterStore());

        // Act
        var result = await service.GetAllAsync(CancellationToken.None);

        // Assert
        Assert.AreEqual(0, result.Count);
    }

    [TestMethod]
    public async Task GetAllAsync_ReturnsProductsOrderedByIdAndMapsTheirProperties()
    {
        // Arrange
        await using var db = CreateDbContext();
        db.Cereals.AddRange(
            new CerealProductModel
            {
                Id = 2,
                Name = "Second Cereal",
                ManufacturerId = 2,
                Hot = true,
                Calories = 80,
                Protein = 2,
                Fat = 1,
                Sodium = 100,
                Fiber = 2m,
                Carbo = 10m,
                Sugars = 5m,
                Potass = 50,
                Vitamins = 25,
                Shelf = 2,
                Weight = 1.2m,
                Cups = 0.75m,
                Rating = 42.5m
            },
            new CerealProductModel
            {
                Id = 1,
                Name = "First Cereal",
                ManufacturerId = 1,
                Hot = false,
                Calories = 70,
                Protein = 4,
                Fat = 1,
                Sodium = 130,
                Fiber = 10m,
                Carbo = 5m,
                Sugars = 6m,
                Potass = 280,
                Vitamins = 25,
                Shelf = 3,
                Weight = 1m,
                Cups = 0.33m,
                Rating = 68.402973m
            });
        db.Manufacturers.AddRange(
            new ManifacturerModel { Id = 1, CompanyCode = "A", CompanyName = "Alpha" },
            new ManifacturerModel { Id = 2, CompanyCode = "B", CompanyName = "Beta" });

        await db.SaveChangesAsync();
        var service = new CerealProductService(db, new FilterStore());

        // Act
        var result = await service.GetAllAsync(CancellationToken.None);

        // Assert
        CerealProductDto[] expected =
        [
            new(1, "First Cereal", "A", false, 70, 4, 1, 130,
                10m, 5m, 6m, 280, 25, 3, 1m, 0.33m, 68.402973m),
            new(2, "Second Cereal", "B", true, 80, 2, 1, 100,
                2m, 10m, 5m, 50, 25, 2, 1.2m, 0.75m, 42.5m)
        ];

        CollectionAssert.AreEqual(expected, result.ToArray());
    }

    private static CerealDBContext CreateDbContext()
    {
        var options = new DbContextOptionsBuilder<CerealDBContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        return new CerealDBContext(options);
    }
}