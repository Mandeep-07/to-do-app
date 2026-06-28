import Item from "./Todoitem";
import Filterbox from "./Filter";

function Todolist({ ic, todos, filter, setFilter, clearCompleted, toggleComplete, deleteTodo }) {
  const filteredTodos =
    filter === "all"
      ? todos
      : filter === "active"
      ? todos.filter((todo) => !todo.completed)
      : todos.filter((todo) => todo.completed);

  return (
    <>
      {/* Main todo card */}
      <div
        className={`w-[85%] md:w-[35%] mx-auto mt-5 ${
          ic === "dark" ? "bg-[#25273c]" : "bg-white"
        } rounded-sm shadow-2xl overflow-hidden`}
      >
        <div className="max-h-[285px] overflow-y-auto scrollbar-none">
          {filteredTodos.map((todo) => (
            <Item
              key={todo.id}
              todo={todo}
              ic={ic}
              toggleComplete={toggleComplete}
              deleteTodo={deleteTodo}
            />
          ))}
        </div>

        <Filterbox
          ic={ic}
          todos={todos}
          filter={filter}
          setFilter={setFilter}
          clearCompleted={clearCompleted}
        />
      </div>

      {/* Separate mobile filter card */}
      <div
        className={`md:hidden w-[85%] mx-auto mt-6 rounded-sm shadow-2xl p-4 flex justify-center gap-5 ${
          ic === "dark" ? "bg-[#25273c]" : "bg-white"
        }`}
      >
        <p className="text-blue-500 cursor-pointer" onClick={() => setFilter("all")}>All</p>
        <p className={`${ic==="dark"?'hover:text-white':'hover:text-gray-600'} cursor-pointer transition`} onClick={() => setFilter("active")}>Active</p>
        <p className={`${ic==="dark"?'hover:text-white':'hover:text-gray-600'} cursor-pointer transition`} onClick={() => setFilter("completed")}>Completed</p>
      </div>
    </>
  );
}

export default Todolist;