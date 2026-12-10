using CerealBackend.DataBase;
using CerealBackend.Dtos;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Services;

public sealed class CerealProductService(CerealDBContext db)
    : ICerealProductService
{
    public async Task<IReadOnlyList<CerealProductDto>> GetAllAsync(
        CancellationToken cancellationToken)
    {
        return await db.Cereals
            .AsNoTracking()
            .OrderBy(cereal => cereal.Id)
            .Join(db.Manufacturers, cereal => cereal.ManufacturerId, manufacturer => manufacturer.Id,
                (cereal, manufacturer) => new { Cereal = cereal, Manufacturer = manufacturer })
            .Select(allInfo => new CerealProductDto(
                allInfo.Cereal.Id,
                allInfo.Cereal.Name,
                allInfo.Manufacturer.CompanyCode,
                allInfo.Cereal.Hot,
                allInfo.Cereal.Calories,
                allInfo.Cereal.Protein,
                allInfo.Cereal.Fat,
                allInfo.Cereal.Sodium,
                allInfo.Cereal.Fiber,
                allInfo.Cereal.Carbo,
                allInfo.Cereal.Sugars,
                allInfo.Cereal.Potass,
                allInfo.Cereal.Vitamins,
                allInfo.Cereal.Shelf,
                allInfo.Cereal.Weight,
                allInfo.Cereal.Cups,
                allInfo.Cereal.Rating))
            .ToListAsync(cancellationToken);
    }
}