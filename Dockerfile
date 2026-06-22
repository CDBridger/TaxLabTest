# Stage 1: Build frontend
FROM node:lts-alpine AS frontend
WORKDIR /app
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
COPY web/package*.json ./
RUN npm ci
COPY web/ .
RUN npm run build

# Stage 2: Build API
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS api
WORKDIR /src
COPY api/TaxLab.Api/TaxLab.Api.csproj TaxLab.Api/
RUN dotnet restore TaxLab.Api/TaxLab.Api.csproj
COPY api/ .
RUN dotnet publish TaxLab.Api/TaxLab.Api.csproj -c Release -o /publish

# Stage 3: Runtime — API serves the frontend from wwwroot
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=api /publish .
COPY --from=frontend /app/dist ./wwwroot
EXPOSE 5000
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "TaxLab.Api.dll"]
