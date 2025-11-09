import { createRoot } from 'react-dom/client';
import './index.css';
import { Todo } from './components/Todo/Todo';
import { NavBar } from './components/NavBar/NavBar';

function App() {
  return <>
    <NavBar />
    <Todo />
  </>;
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);