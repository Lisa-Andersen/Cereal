using CerealBackend.DataBase;
using CerealBackend.Dtos;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Services;

public sealed class ManufacturerService(CerealDBContext db)
    : IManufacturerService
{
    public async Task<IReadOnlyList<ManufacturerDto>> GetAllAsync(
        CancellationToken cancellationToken)
    {
        return await db.Manufacturers
            .AsNoTracking()
            .OrderBy(manufacturer => manufacturer.Id)
            .Select(manufacturer => new ManufacturerDto(
                manufacturer.Id,
                manufacturer.CompanyCode,
                manufacturer.CompanyName))
            .ToListAsync(cancellationToken);
    }
}
