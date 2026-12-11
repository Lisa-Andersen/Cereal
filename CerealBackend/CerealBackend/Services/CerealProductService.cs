using CerealBackend.DataBase;
using CerealBackend.Dtos;
using Microsoft.EntityFrameworkCore;

namespace CerealBackend.Services;

public sealed class CerealProductService(CerealDBContext db, IFilterStore filterStore)
    : ICerealProductService
{
    public Task SetFilter(FilterDto filterDto)
    {
        filterStore.Set(filterDto);
        return Task.CompletedTask;
    }

    public async Task<IReadOnlyList<CerealProductDto>> GetAllAsync(
        CancellationToken cancellationToken)
    {
        return await db.Cereals
            .AsNoTracking()
            .OrderBy(cereal => cereal.Id)
            .Join(db.Manufacturers, cereal => cereal.ManufacturerId, manufacturer => manufacturer.Id,
                (cereal, manufacturer) => new { Cereal = cereal, Manufacturer = manufacturer })
            .Where(allInfo => filterStore.Current.Substring == null ||
                allInfo.Cereal.Name.Contains(filterStore.Current.Substring))
            .Where(allInfo => filterStore.Current.ManufacturerId == null ||
                allInfo.Cereal.ManufacturerId == filterStore.Current.ManufacturerId)
            .Where(allInfo => filterStore.Current.Hot == null ||
                allInfo.Cereal.Hot == filterStore.Current.Hot)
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