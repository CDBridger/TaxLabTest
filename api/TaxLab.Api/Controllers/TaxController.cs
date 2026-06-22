// api/TaxLab.Api/Controllers/TaxController.cs
using Microsoft.AspNetCore.Mvc;
using TaxLab.Api.Models;
using TaxLab.Api.Services;

namespace TaxLab.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TaxController : ControllerBase
{
    private static readonly decimal[] ValidKiwiSaverRates = [0.03m, 0.04m, 0.06m, 0.08m, 0.10m];

    private readonly ITaxCalculationService _service;

    public TaxController(ITaxCalculationService service)
    {
        _service = service;
    }

    [HttpPost("calculate")]
    public ActionResult<TaxCalculationResponse> Calculate(TaxCalculationRequest request)
    {
        if (request.KiwiSaverRate.HasValue && !ValidKiwiSaverRates.Contains(request.KiwiSaverRate.Value))
            return BadRequest($"Invalid KiwiSaver rate. Valid rates are: {string.Join(", ", ValidKiwiSaverRates.Select(r => $"{r:P0}"))}.");

        var response = _service.Calculate(request);
        return Ok(response);
    }
}
