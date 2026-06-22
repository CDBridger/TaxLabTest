using TaxLab.Api.Repositories;
using TaxLab.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddScoped<ITaxCalculationService, TaxCalculationService>();
builder.Services.AddSingleton<ITaxBandRepository, InMemoryTaxBandRepository>();
builder.Services.AddSingleton<IAccSettingsRepository, InMemoryAccSettingsRepository>();
builder.Services.AddSingleton<IKiwiSaverRateRepository, InMemoryKiwiSaverRateRepository>();

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options => options.SupportNonNullableReferenceTypes());

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors();
app.UseStaticFiles();
app.MapControllers();
app.MapFallbackToFile("index.html");
app.Run();
