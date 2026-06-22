using TaxLab.Api.Models;
using TaxLab.Api.Repositories;

namespace TaxLab.Api.Services;

public class TaxCalculationService(
    ITaxBandRepository taxBandRepository,
    IAccSettingsRepository accSettingsRepository) : ITaxCalculationService
{
    public TaxCalculationResponse Calculate(TaxCalculationRequest request)
    {
        var bandDefs = taxBandRepository.GetBands();
        var acc = accSettingsRepository.GetSettings();

        if (request.AnnualSalary <= 0)
        {
            return new TaxCalculationResponse
            {
                GrossAnnual = 0,
                Tax = new TaxBreakdown
                {
                    Bands = bandDefs.Select(b => new TaxBand
                    {
                        From = b.From, To = b.To, Rate = b.Rate, Amount = 0
                    }).ToList(),
                    Total = 0
                },
                Acc       = request.IncludeAcc           ? 0m : null,
                KiwiSaver = request.KiwiSaverRate != null ? 0m : null,
                NetAnnual = 0
            };
        }

        var salary = request.AnnualSalary;

        var bands = bandDefs.Select(b =>
        {
            var taxable = b.To.HasValue
                ? Math.Max(0, Math.Min(salary, b.To.Value) - b.From)
                : Math.Max(0, salary - b.From);

            return new TaxBand
            {
                From   = b.From,
                To     = b.To,
                Rate   = b.Rate,
                Amount = Math.Round(taxable * b.Rate, 2)
            };
        }).ToList();

        var totalTax      = bands.Sum(b => b.Amount);
        decimal? accLevy  = request.IncludeAcc
            ? Math.Round(Math.Min(salary, acc.Cap) * acc.Rate, 2)
            : null;
        decimal? kiwiSaver = request.KiwiSaverRate.HasValue
            ? Math.Round(salary * request.KiwiSaverRate.Value, 2)
            : null;
        var net = Math.Round(salary - totalTax - (accLevy ?? 0) - (kiwiSaver ?? 0), 2);

        return new TaxCalculationResponse
        {
            GrossAnnual = salary,
            Tax         = new TaxBreakdown { Bands = bands, Total = totalTax },
            Acc         = accLevy,
            KiwiSaver   = kiwiSaver,
            NetAnnual   = net
        };
    }
}
