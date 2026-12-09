using CerealBackend.Dtos;

namespace CerealBackend.Services;

public interface ICerealProductService
{
    Task<IReadOnlyList<CerealProductDto>> GetAllAsync(
        CancellationToken cancellationToken);
}