namespace TaxLab.Api.Repositories;

public interface IKiwiSaverRateRepository
{
    IReadOnlyList<decimal> GetValidRates();
}
