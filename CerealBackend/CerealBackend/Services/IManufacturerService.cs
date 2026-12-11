using CerealBackend.Dtos;

namespace CerealBackend.Services;

public interface IManufacturerService
{
    Task<IReadOnlyList<ManufacturerDto>> GetAllAsync(
        CancellationToken cancellationToken);
}
