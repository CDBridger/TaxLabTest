namespace TaxLab.Api.Models;

public class TaxBreakdown
{
    public List<TaxBand> Bands { get; init; } = [];
    public decimal Total { get; init; }
}

public class TaxCalculationResponse
{
    public decimal GrossAnnual { get; init; }
    public TaxBreakdown Tax { get; init; } = new();
    public decimal? Acc { get; init; }
    public decimal? KiwiSaver { get; init; }
    public decimal NetAnnual { get; init; }
}
