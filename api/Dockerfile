# api/Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY TaxLab.Api/TaxLab.Api.csproj TaxLab.Api/
RUN dotnet restore TaxLab.Api/TaxLab.Api.csproj
COPY . .
RUN dotnet publish TaxLab.Api/TaxLab.Api.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
EXPOSE 5000
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "TaxLab.Api.dll"]
