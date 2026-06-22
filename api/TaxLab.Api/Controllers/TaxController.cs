// api/TaxLab.Api/Controllers/TaxController.cs
using Microsoft.AspNetCore.Mvc;
using TaxLab.Api.Models;
using TaxLab.Api.Services;

namespace TaxLab.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TaxController : ControllerBase
{
    private readonly TaxCalculationService _service;

    public TaxController(TaxCalculationService service)
    {
        _service = service;
    }

    [HttpPost("calculate")]
    public ActionResult<TaxCalculationResponse> Calculate(TaxCalculationRequest request)
    {
        var response = _service.Calculate(request);
        return Ok(response);
    }
}
