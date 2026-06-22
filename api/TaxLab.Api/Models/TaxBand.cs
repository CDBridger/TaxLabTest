namespace TaxLab.Api.Models;

public class TaxBand
{
    public decimal From { get; init; }
    public decimal? To { get; init; }
    public decimal Rate { get; init; }
    public decimal Amount { get; init; }
}
