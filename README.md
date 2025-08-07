# Task Management Application

A full-stack task management application with a .NET Core backend API and React frontend.

## Project Overview

This application allows users to:
- View a list of tasks
- Add new tasks
- Toggle task completion status
- Delete tasks

The solution follows clean architecture principles with a separation of concerns between the backend API and frontend UI.

## Project Structure

```
task-management-app/
├── backend/                 # .NET Core API
│   ├── TaskAPI/            # Main API project
│   │   ├── Controllers/    # API controllers
│   │   ├── Models/         # Data models
│   │   ├── Services/       # Business logic
│   │   ├── Data/           # Database context and migrations
│   │   ├── Properties/     # Project properties
│   │   ├── appsettings.json # Configuration
│   │   └── Program.cs      # Entry point
│   └── TaskAPI.Tests/      # Unit tests
└── frontend/               # React frontend
    ├── public/             # Static assets
    ├── src/                # React components and logic
    │   ├── components/     # Reusable UI components
    │   ├── services/       # API service calls
    │   ├── App.js          # Main app component
    │   └── index.js        # Entry point
    ├── package.json        # Dependencies
    └── README.md           # Frontend setup
```

## Backend (.NET Core API)

### Technologies Used
- .NET 6.0
- Entity Framework Core (In-Memory Database for simplicity)
- Minimal API approach for lightweight implementation

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/{id}/toggle | Toggle task completion status |
| DELETE | /api/tasks/{id} | Delete a task |

### Data Model

```csharp
public class TaskItem
{
    public int Id { get; set; }
    public string Title { get; set; }
    public bool IsCompleted { get; set; }
    public DateTime CreatedAt { get; set; }
}
```

### Database

For simplicity, this implementation uses Entity Framework Core with an in-memory database. In a production environment, you would use a persistent database like SQL Server, PostgreSQL, or SQLite.

## Frontend (React)

### Technologies Used
- React 18+
- React Hooks for state management
- CSS Modules for component styling
- Axios for HTTP requests

### Component Architecture

- **App**: Root component
- **Header**: Application header
- **TaskManager**: Main container component
- **AddTaskForm**: Form for adding new tasks
- **TaskList**: Displays list of tasks
- **TaskItem**: Individual task display

### State Management

The application uses React's built-in useState and useEffect hooks for state management. For a more complex application, you might consider using Context API or a state management library like Redux.

## Setup Instructions

### Prerequisites

- [.NET 6.0 SDK](https://dotnet.microsoft.com/download/dotnet/6.0)
- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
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

4. The API will be available at `https://localhost:7000` and `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The application will be available at `http://localhost:3000`

### Running Both Applications Together

For the frontend to communicate with the backend, you'll need to run both applications simultaneously:
1. Start the backend API in one terminal
2. Start the frontend in another terminal

The frontend is configured to proxy API requests to the backend server.

## Development Notes

### Backend Development

The backend uses a minimal API approach with:
- Dependency injection for services
- Entity Framework Core for data access
- In-memory database for simplicity

### Frontend Development

The frontend follows modern React practices:
- Functional components with hooks
- Component-based architecture
- CSS Modules for styling
- Service layer for API calls

## Assumptions and Trade-offs

### Assumptions
1. Users want a simple, clean interface for managing tasks
2. Task titles are required and cannot be empty
3. Tasks don't need due dates, priorities, or categories for this implementation
4. The application doesn't require user authentication
5. Data persistence is not critical for this demonstration

### Trade-offs Made
1. **In-memory database**: Chosen for simplicity and quick setup, but data is lost when the application restarts
2. **Minimal API approach**: Chosen for simplicity over a full MVC architecture
3. **Basic styling**: Focus on functionality over complex UI design
4. **No authentication**: Simplified implementation without user management
5. **No extensive error handling**: Basic error handling for common scenarios only

### What Was Left Out
1. User authentication and authorization
2. Task editing capabilities (only creation and completion toggling)
3. Task filtering and sorting
4. Data persistence beyond application restart
5. Comprehensive unit and integration tests
6. Input validation on the backend
7. Advanced state management solutions
8. Responsive design for mobile devices
9. Accessibility features beyond basic HTML semantics

## Future Improvements

1. Add user authentication
2. Implement task editing functionality
3. Add task categories or tags
4. Include due dates and reminders
5. Add data persistence with a real database
6. Implement comprehensive error handling
7. Add unit and integration tests
8. Improve UI/UX with better styling and animations
9. Add responsive design for mobile devices
10. Implement accessibility features

## Submission Notes

This implementation demonstrates:
- Clean separation of concerns between frontend and backend
- RESTful API design principles
- Component-based architecture in React
- Modern development practices with .NET Core and React
- Clear documentation and setup instructions

The application can be run locally by following the setup instructions above.