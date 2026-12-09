# Cerial repository instructions

## Repository shape

This repository contains a small full-stack cereal catalogue:

- `CerealBackend/` is an ASP.NET Core Web API targeting `net10.0`.
- `CerealBackend/CerealBackend.Test/` is an MSTest project targeting `net11.0`, with a project reference to the API.
- `CerealDB/` contains the source CSV and `setupDB.ps1`, which recreates PostgreSQL's `public` schema and imports the cereal data.
- `CerealFrontend/` is a React + TypeScript + Vite application.

Read the scoped guidance before changing an area:

- Backend: `.github/instructions/backend.instructions.md`
- Frontend: `.github/instructions/frontend.instructions.md`

## Build, test, and lint commands

Run backend commands from the repository root:

```powershell
dotnet build CerealBackend\CerealBackend\CerealBackend.csproj
dotnet test CerealBackend\CerealBackend.Test\CerealBackend.Test.csproj
dotnet test CerealBackend\CerealBackend.Test\CerealBackend.Test.csproj --filter "FullyQualifiedName~CerealBackend.Test.Services.CerealProductServiceTests.GetAllAsync_ReturnsProductsOrderedByIdAndMapsTheirProperties"
```

Run frontend commands from `CerealFrontend\`:

```powershell
npm install
npm run dev
npm run build
npm run lint
npm test
npm test -- src\features\cereals\components\CerealTable.test.tsx
```

The backend reads `DB_CONNECTION_STRING` from `CerealBackend\CerealBackend\.env` during application startup. Do not commit credentials. `CerealDB\setupDB.ps1` is destructive: it drops and recreates the PostgreSQL `public` schema, so run it only against a disposable database.

## Architecture and data flow

The backend uses a controller-service-data model:

1. `Program.cs` loads environment configuration, registers the PostgreSQL `CerealDBContext`, registers `ICerealProductService` as scoped, configures CORS for the Vite dev server, and maps controllers.
2. Controllers in `CerealBackend/CerealBackend/Controllers/` own HTTP routing and status results.
3. Services in `CerealBackend/CerealBackend/Services/` query EF Core and contain application/data-access logic.
4. `CerealDBContext` and `CerealProductModel` map the `cereals` table defined by `CerealDB/setupDB.ps1`.
5. API responses use DTOs in `Dtos/`; do not expose EF entities directly. The current catalogue contract is `GET /api/CerealProduct`, ordered by cereal ID.

The frontend follows a small feature boundary:

1. `src/features/cereals/api/` owns typed HTTP calls to the backend.
2. `src/features/cereals/types.ts` mirrors the API response shape.
3. `src/features/cereals/components/` owns the accessible catalogue table and its UI behavior.
4. `App.tsx` composes the page and owns fetch loading/error state.

Keep cereal-specific frontend code under `src/features/cereals`; do not introduce generic shared layers without concrete reuse. Treat the backend contract as authoritative: do not invent server-side filters, sorting, mutations, or authorization endpoints.

## Cross-project conventions

- When changing an API field, update the database model/schema, DTO, service projection, frontend type, and UI/tests together.
- Preserve explicit result ordering when clients or tests depend on it.
- Backend database reads are asynchronous, use `CancellationToken`, and use `AsNoTracking()` for read-only queries.
- Keep controllers focused on HTTP concerns and put query/application behavior in services.
- Keep unit tests independent of PostgreSQL: controller tests use fakes and service tests use EF Core InMemory. Database-connection tests are integration tests and require configured environment state.
- Mirror backend feature folders in `CerealBackend.Test/` only where tests exist.
- Frontend views must retain loading, empty, and error states; failed requests must not look successful or fall back silently to sample data.
- Keep frontend table markup accessible, including table captions, column scopes, row keys, and status/alert roles where applicable.
- Follow the existing nullable, TypeScript, and lint settings rather than broadening compiler or package configuration for a local change.
