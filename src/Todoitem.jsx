import cross from "./assets/icon-cross.svg";
import check from "./assets/icon-check.svg";

function Item({ ic, todo, toggleComplete,deleteTodo }) {
  return (
    <div
      className={`flex items-center justify-between w-full p-4 border-b ${
        ic === "dark" ? "border-gray-700" : "border-gray-300"
      } group`}
    >
      <div className="flex items-center gap-4">

        {todo.completed ? (
          <div
            onClick={() => toggleComplete(todo.id)}
            className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center cursor-pointer"
          >
            <img src={check} alt="check" className="w-3 h-3" />
          </div>
        ) : (
          <div
            onClick={() => toggleComplete(todo.id)}
            className={`border rounded-full h-6 w-6 cursor-pointer ${
              ic === "dark" ? "border-gray-600" : "border-gray-300"
            }`}
          ></div>
        )}

        <p
          className={`${
            todo.completed
              ? "line-through text-gray-500"
              : ic === "dark"
              ? "text-gray-300"
              : "text-gray-800"
          }`}
        >
          {todo.text}
        </p>
      </div>

      <img
        onClick={() => deleteTodo(todo.id)}
        className="h-5 w-5 opacity-0 group-hover:opacity-100 transition cursor-pointer"
        src={cross}
        alt="cross"
      />
    </div>
  );
}

export default Item;