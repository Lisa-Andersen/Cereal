using CerealBackend.Dtos;

namespace CerealBackend.Services;

public interface ICerealProductService
{
    Task SetFilter(FilterDto filterDto);

    Task<IReadOnlyList<CerealProductDto>> GetAllAsync(
        CancellationToken cancellationToken);
}