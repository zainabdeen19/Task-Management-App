# Task Management Frontend

This is the frontend for the Task Management application built with React.

## Technologies Used

- React 18+
- Axios for HTTP requests
- CSS Modules for styling

## Project Structure

```
src/
├── components/     # Reusable UI components
├── services/       # API service calls
├── App.js          # Main app component
└── index.js        # Entry point
```

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Running the Application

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

## Development Notes

### Component Architecture

- **App**: Root component
- **Header**: Application header
- **TaskManager**: Main container component
- **AddTaskForm**: Form for adding new tasks
- **TaskList**: Displays list of tasks
- **TaskItem**: Individual task display

### State Management

The application uses React's built-in useState and useEffect hooks for state management.

### API Communication

The frontend communicates with the backend API through the TaskService, which uses Axios for HTTP requests.

### Styling

The application uses CSS Modules for component-scoped styling to avoid conflicts and improve maintainability.

### Proxy Configuration

The frontend is configured to proxy API requests to the backend server at `https://localhost:7000` through the proxy setting in package.json.