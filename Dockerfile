# Stage 1: Build API and generate OpenAPI spec
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS api
WORKDIR /src
COPY api/TaxLab.Api/TaxLab.Api.csproj TaxLab.Api/
RUN dotnet restore TaxLab.Api/TaxLab.Api.csproj
COPY api/ .
RUN dotnet publish TaxLab.Api/TaxLab.Api.csproj -c Release -o /publish
RUN dotnet tool restore
RUN dotnet swagger tofile --output /openapi.json /publish/TaxLab.Api.dll v1

# Stage 2: Build frontend — types generated from the spec
FROM node:lts-alpine AS frontend
WORKDIR /app
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
COPY web/.npmrc web/package*.json ./
RUN npm ci
COPY web/ .
COPY --from=api /openapi.json ./openapi.json
RUN npx openapi-typescript openapi.json -o src/types/api.generated.ts
RUN npm run build

# Stage 3: Runtime — API serves the frontend from wwwroot
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=api /publish .
COPY --from=frontend /app/dist ./wwwroot
EXPOSE 5000
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "TaxLab.Api.dll"]
