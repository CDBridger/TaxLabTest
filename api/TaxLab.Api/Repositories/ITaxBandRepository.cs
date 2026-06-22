using TaxLab.Api.Models;

namespace TaxLab.Api.Repositories;

public interface ITaxBandRepository
{
    IReadOnlyList<TaxBandDefinition> GetBands();
}
