using CerealBackend.Dtos;
using CerealBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace CerealBackend.Controllers;

[ApiController]
[Route("api/CerealProduct")]
public sealed class CerealProductController(
    ICerealProductService cerealProductService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<CerealProductDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<CerealProductDto>>> GetAll(
        CancellationToken cancellationToken)
    {
        var products = await cerealProductService.GetAllAsync(cancellationToken);
        return Ok(products);
    }

    [HttpPut]
    public async Task<IActionResult> SetFilter(FilterDto filterDto)
    {
        await cerealProductService.SetFilter(filterDto);
        return Ok();
    }
}