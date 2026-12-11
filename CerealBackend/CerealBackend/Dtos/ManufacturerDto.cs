namespace CerealBackend.Dtos;

/// <summary>Represents a manufacturer returned by the API.</summary>
public sealed record ManufacturerDto(
    short Id,
    string CompanyCode,
    string CompanyName);
