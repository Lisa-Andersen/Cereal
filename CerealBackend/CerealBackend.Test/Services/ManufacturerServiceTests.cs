using CerealBackend.DataBase;
using CerealBackend.Dtos;
using CerealBackend.Models;
using CerealBackend.Services;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Test.Services;

[TestClass]
public sealed class ManufacturerServiceTests
{
    [TestMethod]
    public async Task GetAllAsync_ReturnsManufacturersOrderedByIdAndMapsTheirProperties()
    {
        // This verifies that the service sorts manufacturers by ID and maps
        // the database entity properties to the public DTO property names.
        // The records are inserted out of order to make the ordering assertion meaningful.
        // Arrange
        await using var db = CreateDbContext();
        db.Manufacturers.AddRange(
            new ManifacturerModel
            {
                Id = 2,
                CompanyCode = "G",
                CompanyName = "General Mills"
            },
            new ManifacturerModel
            {
                Id = 1,
                CompanyCode = "A",
                CompanyName = "American Home Food Products"
            });

        await db.SaveChangesAsync();
        var service = new ManufacturerService(db);

        // Act
        var result = await service.GetAllAsync(CancellationToken.None);

        // Assert
        ManufacturerDto[] expected =
        [
            new(1, "A", "American Home Food Products"),
            new(2, "G", "General Mills")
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
