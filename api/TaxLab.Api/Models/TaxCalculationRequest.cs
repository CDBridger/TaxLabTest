namespace TaxLab.Api.Models;

public class TaxCalculationRequest
{
    public decimal AnnualSalary { get; init; }
    public bool IncludeAcc { get; init; }
    public decimal? KiwiSaverRate { get; init; }
}
