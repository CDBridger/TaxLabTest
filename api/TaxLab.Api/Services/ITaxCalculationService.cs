using TaxLab.Api.Models;

namespace TaxLab.Api.Services;

public interface ITaxCalculationService
{
    TaxCalculationResponse Calculate(TaxCalculationRequest request);
}
