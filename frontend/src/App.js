import React from 'react';
import Header from './components/Header';
import TaskManager from './components/TaskManager';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <TaskManager />
      </main>
    </div>
  );
}

export default App;