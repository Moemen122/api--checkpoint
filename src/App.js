import './App.css';
import UserList from './UserList';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">👥 User Directory</h1>
        <p className="app-subtitle">Fetched from JSONPlaceholder API</p>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
