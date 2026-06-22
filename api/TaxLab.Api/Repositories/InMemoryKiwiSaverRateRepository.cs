namespace TaxLab.Api.Repositories;

public class InMemoryKiwiSaverRateRepository : IKiwiSaverRateRepository
{
    private static readonly IReadOnlyList<decimal> Rates = [0.03m, 0.04m, 0.06m, 0.08m, 0.10m];

    public IReadOnlyList<decimal> GetValidRates() => Rates;
}
