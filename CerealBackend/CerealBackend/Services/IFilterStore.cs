using CerealBackend.Dtos;

namespace CerealBackend.Services;

public interface IFilterStore
{
    FilterDto Current { get; }

    void Set(FilterDto filterDto);
}
