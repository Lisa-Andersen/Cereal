using CerealBackend.Dtos;

namespace CerealBackend.Services;

public sealed class FilterStore : IFilterStore
{
    public FilterDto Current { get; private set; } = new(null, null, null);

    public void Set(FilterDto filterDto)
    {
        Current = filterDto;
    }
}
