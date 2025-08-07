# Task Management API

This is the backend API for the Task Management application built with .NET Core.

## Technologies Used

- .NET 6.0
- Entity Framework Core (In-Memory Database)
- Minimal API approach
- Swagger for API documentation

## Project Structure

```
TaskAPI/
├── Controllers/    # API controllers
├── Models/         # Data models
├── Services/       # Business logic
├── Data/           # Database context
├── Properties/     # Project properties
├── appsettings.json # Configuration
└── Program.cs      # Entry point
```

## Setup Instructions

### Prerequisites

- [.NET 6.0 SDK](https://dotnet.microsoft.com/download/dotnet/6.0)

### Running the Application

1. Navigate to the TaskAPI directory:
   ```bash
   cd backend/TaskAPI
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```

4. The API will be available at:
   - https://localhost:7000
   - http://localhost:5000

5. Swagger UI will be available at:
   - https://localhost:7000/swagger
   - http://localhost:5000/swagger

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/{id}/toggle | Toggle task completion status |
| DELETE | /api/tasks/{id} | Delete a task |

## Database

This implementation uses Entity Framework Core with an in-memory database for simplicity. In a production environment, you would use a persistent database like SQL Server, PostgreSQL, or SQLite.

## Testing

To run the unit tests:

```bash
cd backend/TaskAPI.Tests
dotnet test