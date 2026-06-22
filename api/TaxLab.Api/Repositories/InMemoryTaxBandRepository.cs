using TaxLab.Api.Models;

namespace TaxLab.Api.Repositories;

public class InMemoryTaxBandRepository : ITaxBandRepository
{
    private static readonly IReadOnlyList<TaxBandDefinition> Bands =
    [
        new() { From = 0m,       To = 14_000m, Rate = 0.115m },
        new() { From = 14_000m,  To = 48_000m, Rate = 0.21m  },
        new() { From = 48_000m,  To = 70_000m, Rate = 0.315m },
        new() { From = 70_000m,  To = null,    Rate = 0.355m },
    ];

    public IReadOnlyList<TaxBandDefinition> GetBands() => Bands;
}
