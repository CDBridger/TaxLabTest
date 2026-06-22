using TaxLab.Api.Models;

namespace TaxLab.Api.Services;

public class TaxCalculationService : ITaxCalculationService
{
    private static readonly (decimal From, decimal? To, decimal Rate)[] Bands =
    [
        (0m,       14_000m, 0.115m),
        (14_000m,  48_000m, 0.21m),
        (48_000m,  70_000m, 0.315m),
        (70_000m,  null,    0.355m),
    ];

    private const decimal AccRate = 0.016m;
    private const decimal AccCap  = 142_283m;

    public TaxCalculationResponse Calculate(TaxCalculationRequest request)
    {
        if (request.AnnualSalary <= 0)
        {
            return new TaxCalculationResponse
            {
                GrossAnnual = 0,
                Tax = new TaxBreakdown
                {
                    Bands = Bands.Select(b => new TaxBand
                    {
                        From = b.From, To = b.To, Rate = b.Rate, Amount = 0
                    }).ToList(),
                    Total = 0
                },
                Acc        = request.IncludeAcc           ? 0m    : null,
                KiwiSaver  = request.KiwiSaverRate != null ? 0m   : null,
                NetAnnual  = 0
            };
        }

        var salary = request.AnnualSalary;

        var bands = Bands.Select(b =>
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

        var totalTax   = bands.Sum(b => b.Amount);
        decimal? acc   = request.IncludeAcc
            ? Math.Round(Math.Min(salary, AccCap) * AccRate, 2)
            : null;
        decimal? kiwiSaver = request.KiwiSaverRate.HasValue
            ? Math.Round(salary * request.KiwiSaverRate.Value, 2)
            : null;
        var net = Math.Round(salary - totalTax - (acc ?? 0) - (kiwiSaver ?? 0), 2);

        return new TaxCalculationResponse
        {
            GrossAnnual = salary,
            Tax         = new TaxBreakdown { Bands = bands, Total = totalTax },
            Acc         = acc,
            KiwiSaver   = kiwiSaver,
            NetAnnual   = net
        };
    }
}
