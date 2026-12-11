using CerealBackend.Controllers;
using CerealBackend.Dtos;
using CerealBackend.Services;
using Microsoft.AspNetCore.Mvc;

namespace CerealBackend.Test.Controllers;

[TestClass]
public sealed class CerealProductControllerTests
{
   /* [TestMethod]
    public async Task GetAll_ReturnsOkWithProducts()
    {
        // Arrange
        IReadOnlyList<CerealProductDto> products =
        [
            new CerealProductDto(
                1, "Example Cereal", 1, false, 70, 4, 1, 130,
                10m, 5m, 6m, 280, 25, 3, 1m, 0.33m, 68.402973m)
        ];

        var service = new FakeCerealProductService(products);
        var controller = new CerealProductController(service);

        // Act
        var result = await controller.GetAll(CancellationToken.None);

        // Assert
        if (result.Result is not OkObjectResult okResult)
        {
            Assert.Fail("Expected the controller to return HTTP 200 OK.");
            return;
        }

        Assert.AreSame(products, okResult.Value);
    }

    [TestMethod]
    public async Task GetAll_ForwardsCancellationTokenToService()
    {
        // Arrange
        var cancellationToken = new CancellationTokenSource().Token;
        var service = new FakeCerealProductService([]);
        var controller = new CerealProductController(service);

        // Act
        await controller.GetAll(cancellationToken);

        // Assert
        Assert.IsTrue(service.ReceivedCancellationToken == cancellationToken);
    }

    private sealed class FakeCerealProductService(
        IReadOnlyList<CerealProductDto> products) : ICerealProductService
    {
        public CancellationToken? ReceivedCancellationToken { get; private set; }

        public Task<IReadOnlyList<CerealProductDto>> GetAllAsync(
            CancellationToken cancellationToken)
        {
            ReceivedCancellationToken = cancellationToken;
            return Task.FromResult(products);
        }
    }*/
}