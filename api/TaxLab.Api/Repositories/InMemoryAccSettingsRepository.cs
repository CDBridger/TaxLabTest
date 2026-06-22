using TaxLab.Api.Models;

namespace TaxLab.Api.Repositories;

public class InMemoryAccSettingsRepository : IAccSettingsRepository
{
    private static readonly AccSettings Settings = new() { Rate = 0.016m, Cap = 142_283m };

    public AccSettings GetSettings() => Settings;
}
