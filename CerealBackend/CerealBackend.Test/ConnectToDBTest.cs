using CerealBackend.DataBase;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Test;

[TestClass]
public sealed class ConnectToDBTest
{
   /* [TestMethod]
    public async Task FetchesFirstCerealFromDatabase()
    {
        var connectionString = Environment.GetEnvironmentVariable("DB_CONNECTION_STRING");

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                "Set the DB_CONNECTION_STRING environment variable before running this test.");
        }

        var options = new DbContextOptionsBuilder<CerealDBContext>()
            .UseNpgsql(connectionString)
            .Options;

        await using var db = new CerealDBContext(options);

        var firstCereal = await db.Cereals
            .AsNoTracking()
            .OrderBy(cereal => cereal.Id)
            .FirstAsync();

        Assert.AreEqual("100% Bran", firstCereal.Name);
    }*/
}