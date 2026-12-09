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
            .Select(cereal => new CerealProductDto(
                cereal.Id,
                cereal.Name,
                cereal.ManufacturerId,
                cereal.Hot,
                cereal.Calories,
                cereal.Protein,
                cereal.Fat,
                cereal.Sodium,
                cereal.Fiber,
                cereal.Carbo,
                cereal.Sugars,
                cereal.Potass,
                cereal.Vitamins,
                cereal.Shelf,
                cereal.Weight,
                cereal.Cups,
                cereal.Rating))
            .ToListAsync(cancellationToken);
    }
}