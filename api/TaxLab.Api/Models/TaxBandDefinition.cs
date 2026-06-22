namespace TaxLab.Api.Models;

public class TaxBandDefinition
{
    public decimal From { get; init; }
    public decimal? To { get; init; }
    public decimal Rate { get; init; }
}
