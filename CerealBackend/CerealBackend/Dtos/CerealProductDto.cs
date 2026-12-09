namespace CerealBackend.Dtos;

/// <summary>Represents a cereal product returned by the API.</summary>
public sealed record CerealProductDto(
    long Id,
    string Name,
    short ManufacturerId,
    bool Hot,
    int Calories,
    int Protein,
    int Fat,
    int Sodium,
    decimal Fiber,
    decimal Carbo,
    decimal Sugars,
    int Potass,
    int Vitamins,
    int Shelf,
    decimal Weight,
    decimal Cups,
    decimal Rating);