---
applyTo: "CerealBackend/**"
---

# Backend instructions

## Purpose and technology
- This backend provides RESTful API access to American cereal data.
- It is an ASP.NET Core Web API using controllers.
- PostgreSQL is accessed through Entity Framework Core and the Npgsql provider.
- Tests use MSTest. The test project references the backend.
- Check the project files for the current target frameworks and package versions. The backend currently targets .NET 10; the test project targets .NET 11.

## Project structure
- `CerealBackend/CerealBackend/Controllers/`: HTTP endpoints and status codes.
- `CerealBackend/CerealBackend/Services/`: application and data-access logic used by controllers.
- `CerealBackend/CerealBackend/DataBase/`: EF Core `DbContext` and database configuration.
- `CerealBackend/CerealBackend/Models/`: database entities.
- `CerealBackend/CerealBackend/Dtos/`: API request and response types.
- `CerealBackend/CerealBackend/Migrations/`: EF Core migrations.
- `CerealBackend/CerealBackend.Test/`: MSTest project.

Keep tests organized in folders that mirror the backend feature folders:
- `Controllers/FooController.cs` → `CerealBackend.Test/Controllers/FooControllerTests.cs`
- `Services/FooService.cs` → `CerealBackend.Test/Services/FooServiceTests.cs`

Only mirror folders that have tests; not every backend folder needs a corresponding test folder.

## Coding conventions

- Follow the existing C# style and nullable settings in the project.
- Follow SOLID principles and keep classes focused on a single responsibility.
- Add code comments when the purpose of a class or method is not obvious from its name.
- Use PascalCase for types and public members, camelCase for parameters and local variables, and prefix interfaces with `I`.
- Keep controllers focused on HTTP concerns; delegate application and data-access logic to services.
- Use asynchronous APIs for database operations. Name async methods with the `Async` suffix, and accept and forward a `CancellationToken`.
- Use `AsNoTracking()` for read-only EF Core queries. Return DTOs from API endpoints, not EF Core entities.
- Make result ordering explicit when clients or tests depend on it.
- Write MSTest tests using Arrange–Act–Assert and descriptive names. Unit tests should not require a live PostgreSQL database.
- Handle errors explicitly; avoid broad `catch` blocks and silent fallback values.
- Keep changes focused. Don’t make unrelated refactors or change frameworks and package versions without a clear need.

## Database and dependency injection

- Consult `CerealDB/setupDB.ps1` before changing entity mappings or database queries; it defines the database schema.
- The setup script drops and recreates the `public` schema. Run it only against a database confirmed to be disposable.
- Register the DbContext and its services in `Program.cs`. Services that depend on the DbContext should use a scoped lifetime.

## Testing and working efficiently
- Keep unit tests independent of a running PostgreSQL database. Use a fake service for controller tests and the configured EF Core InMemory provider for service tests where appropriate.
- Treat tests that connect to PostgreSQL as integration tests, not unit tests.
- Read only the files needed for the task, follow existing project patterns, and avoid unrelated changes.
- Never expose or commit database credentials from `.env`; use the existing `DB_CONNECTION_STRING` configuration.