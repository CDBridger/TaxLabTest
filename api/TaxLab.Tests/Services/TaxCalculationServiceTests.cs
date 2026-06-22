using TaxLab.Api.Models;
using TaxLab.Api.Repositories;
using TaxLab.Api.Services;

namespace TaxLab.Tests.Services;

public class TaxCalculationServiceTests
{
    private readonly TaxCalculationService _sut = new(
        new InMemoryTaxBandRepository(),
        new InMemoryAccSettingsRepository());

    [Fact]
    public void Calculate_ZeroSalary_ReturnsAllZeros()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 0,
            IncludeAcc = true,
            KiwiSaverRate = 0.03m
        });

        Assert.Equal(0, result.GrossAnnual);
        Assert.Equal(0, result.Tax.Total);
        Assert.Equal(0, result.Acc);
        Assert.Equal(0, result.KiwiSaver);
        Assert.Equal(0, result.NetAnnual);
    }

    [Fact]
    public void Calculate_NegativeSalary_ReturnsAllZeros()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = -5000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(0, result.GrossAnnual);
        Assert.Equal(0, result.Tax.Total);
        Assert.Null(result.Acc);
        Assert.Null(result.KiwiSaver);
        Assert.Equal(0, result.NetAnnual);
    }

    [Fact]
    public void Calculate_SalaryInBandOneOnly_CorrectTax()
    {
        // $10,000 * 11.5% = $1,150
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 10_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(1150m, result.Tax.Bands[0].Amount);
        Assert.Equal(0m, result.Tax.Bands[1].Amount);
        Assert.Equal(0m, result.Tax.Bands[2].Amount);
        Assert.Equal(0m, result.Tax.Bands[3].Amount);
        Assert.Equal(1150m, result.Tax.Total);
    }

    [Fact]
    public void Calculate_SalarySpanningBandsOneAndTwo_CorrectTax()
    {
        // $30,000: band1 = 14000 * 0.115 = 1610, band2 = 16000 * 0.21 = 3360
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 30_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(1610m, result.Tax.Bands[0].Amount);
        Assert.Equal(3360m, result.Tax.Bands[1].Amount);
        Assert.Equal(0m, result.Tax.Bands[2].Amount);
        Assert.Equal(0m, result.Tax.Bands[3].Amount);
        Assert.Equal(4970m, result.Tax.Total);
    }

    [Fact]
    public void Calculate_ReferenceCase_60kSalary()
    {
        // $60,000: band1=1610, band2=7140, band3=3780, total=12530
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(1610m, result.Tax.Bands[0].Amount);
        Assert.Equal(7140m, result.Tax.Bands[1].Amount);
        Assert.Equal(3780m, result.Tax.Bands[2].Amount);
        Assert.Equal(0m, result.Tax.Bands[3].Amount);
        Assert.Equal(12530m, result.Tax.Total);
    }

    [Fact]
    public void Calculate_SalarySpanningAllFourBands_CorrectTax()
    {
        // $100,000: band1=1610, band2=7140, band3=6930, band4=10650, total=26330
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 100_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(1610m, result.Tax.Bands[0].Amount);
        Assert.Equal(7140m, result.Tax.Bands[1].Amount);
        Assert.Equal(6930m, result.Tax.Bands[2].Amount);
        Assert.Equal(10650m, result.Tax.Bands[3].Amount);
        Assert.Equal(26330m, result.Tax.Total);
    }

    [Fact]
    public void Calculate_AccIncluded_CorrectLevy()
    {
        // $60,000 * 1.60% = $960
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = true,
            KiwiSaverRate = null
        });

        Assert.Equal(960m, result.Acc);
    }

    [Fact]
    public void Calculate_AccExcluded_NullAcc()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Null(result.Acc);
    }

    [Fact]
    public void Calculate_SalaryAboveAccCap_AccCapped()
    {
        // $200,000 — ACC capped at $142,283 * 1.60% = $2,276.53
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 200_000,
            IncludeAcc = true,
            KiwiSaverRate = null
        });

        Assert.Equal(2276.53m, result.Acc);
    }

    [Theory]
    [InlineData(0.03, 1800)]
    [InlineData(0.04, 2400)]
    [InlineData(0.06, 3600)]
    [InlineData(0.08, 4800)]
    [InlineData(0.10, 6000)]
    public void Calculate_KiwiSaverOptedIn_CorrectContribution(decimal rate, decimal expected)
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = rate
        });

        Assert.Equal(expected, result.KiwiSaver);
    }

    [Fact]
    public void Calculate_KiwiSaverOptedOut_NullKiwiSaver()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Null(result.KiwiSaver);
    }

    [Fact]
    public void Calculate_AllDeductionsActive_CorrectNetAnnual()
    {
        // $60,000 - $12,530 tax - $960 ACC - $1,800 KiwiSaver = $44,710
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = true,
            KiwiSaverRate = 0.03m
        });

        Assert.Equal(44710m, result.NetAnnual);
    }

    [Fact]
    public void Calculate_NoOptionalDeductions_CorrectNetAnnual()
    {
        // $60,000 - $12,530 tax = $47,470
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(47470m, result.NetAnnual);
    }

    [Fact]
    public void Calculate_AllBandsAlwaysReturned_FourBands()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 10_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(4, result.Tax.Bands.Count);
    }

    [Fact]
    public void Calculate_BandDefinitions_CorrectThresholdsAndRates()
    {
        var result = _sut.Calculate(new TaxCalculationRequest
        {
            AnnualSalary = 60_000,
            IncludeAcc = false,
            KiwiSaverRate = null
        });

        Assert.Equal(0m, result.Tax.Bands[0].From);
        Assert.Equal(14_000m, result.Tax.Bands[0].To);
        Assert.Equal(0.115m, result.Tax.Bands[0].Rate);

        Assert.Equal(14_000m, result.Tax.Bands[1].From);
        Assert.Equal(48_000m, result.Tax.Bands[1].To);
        Assert.Equal(0.21m, result.Tax.Bands[1].Rate);

        Assert.Equal(48_000m, result.Tax.Bands[2].From);
        Assert.Equal(70_000m, result.Tax.Bands[2].To);
        Assert.Equal(0.315m, result.Tax.Bands[2].Rate);

        Assert.Equal(70_000m, result.Tax.Bands[3].From);
        Assert.Null(result.Tax.Bands[3].To);
        Assert.Equal(0.355m, result.Tax.Bands[3].Rate);
    }
}
