import bgdeskdark from './assets/bg-desktop-dark.jpg';
import bgdesklight from './assets/bg-desktop-light.jpg';
import bgmobdark from './assets/bg-mobile-dark.jpg';
import bgmoblight from './assets/bg-mobile-light.jpg';
import Header from './Header';
import Todoinput from './Todoinput';
import Todolist from './Todolist';
import { useState } from "react";

function App() {
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState([
    { id: 1, text: "Complete online JavaScript course", completed: true },
    { id: 2, text: "Jog around the park 3x", completed: false },
    { id: 3, text: "10 minutes meditation", completed: false },
    { id: 4, text: "Read for 1 hour", completed: false },
    { id: 5, text: "Pick up groceries", completed: false }
    ]);
  function toggleComplete(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }
  function clearCompleted() {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => !todo.completed)
    );
  }
  function addTodo(text) {
    setTodos((prevTodos) => [
      ...prevTodos,
      {
        id: Date.now(),
        text: text,
        completed: false
      }
    ]);
  }

  function toggletheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }
  function deleteTodo(id) {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  }

  const bg =
    window.innerWidth < 768
      ? theme === "dark"
        ? bgmobdark
        : bgmoblight
      : theme === "dark"
      ? bgdeskdark
      : bgdesklight;

  return (
    <div className="relative">

      {/* Top image */}
      <div
        className="h-[40vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      {/* Bottom color */}
      <div
        className={`h-[60vh] ${
          theme === "dark" ? "bg-[#171823]" : "bg-[#fafafa]"
        }`}
      ></div>

      {/* Main content */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full">
        <Header ic={theme} toggletheme={toggletheme} />
        <Todoinput ic={theme} addTodo={addTodo}/>
        <Todolist clearCompleted={clearCompleted} setFilter={setFilter} filter={filter} ic={theme} todos={todos} deleteTodo={deleteTodo} toggleComplete={toggleComplete}/>
        <p className={`text-center mt-12 md:mt-10 text-sm ${theme === "dark" ? "text-gray-500" : "text-gray-400"}`}>
            Drag and drop to reorder list
        </p>
      </div>
    </div>
  );
}

export default App;