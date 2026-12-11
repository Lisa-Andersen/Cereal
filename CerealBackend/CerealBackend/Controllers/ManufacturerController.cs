using CerealBackend.Dtos;
using CerealBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace CerealBackend.Controllers;

[ApiController]
[Route("api/Manufacturers")]
public sealed class ManufacturerController(
    IManufacturerService manufacturerService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<ManufacturerDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<ManufacturerDto>>> GetAll(
        CancellationToken cancellationToken)
    {
        var manufacturers = await manufacturerService.GetAllAsync(cancellationToken);
        return Ok(manufacturers);
    }
}
