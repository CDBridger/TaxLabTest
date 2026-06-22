using Microsoft.AspNetCore.Mvc;
using TaxLab.Api.Models;
using TaxLab.Api.Repositories;
using TaxLab.Api.Services;

namespace TaxLab.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TaxController(
    ITaxCalculationService service,
    IKiwiSaverRateRepository kiwiSaverRateRepository) : ControllerBase
{
    [HttpPost("calculate")]
    public ActionResult<TaxCalculationResponse> Calculate(TaxCalculationRequest request)
    {
        var validRates = kiwiSaverRateRepository.GetValidRates();
        if (request.KiwiSaverRate.HasValue && !validRates.Contains(request.KiwiSaverRate.Value))
            return BadRequest($"Invalid KiwiSaver rate. Valid rates are: {string.Join(", ", validRates.Select(r => $"{r:P0}"))}.");

        var response = service.Calculate(request);
        return Ok(response);
    }
}
