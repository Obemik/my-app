import './App.css';
import { BookCard } from './components/Book';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>My Book List</h1>
        <BookCard title="The Great Gatsby" author="F. Scott Fitzgerald" year="1925" />
        <BookCard title="To Kill a Mockingbird" author="Harper Lee" year="1960" />
        <BookCard title="1984" author="George Orwell" year="1949" />
        
      </header>
    </div>
  );
}

export default App;