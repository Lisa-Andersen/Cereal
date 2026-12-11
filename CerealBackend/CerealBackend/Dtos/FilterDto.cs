namespace CerealBackend.Dtos;

/// <summary>Represents the criteria used to filter cereal products.</summary>
public sealed record FilterDto(
    string? Substring,
    short? ManufacturerId,
    bool? Hot);
