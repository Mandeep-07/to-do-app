function Filterbox({ic,todos,setFilter,clearCompleted}) {
    const itemsLeft = todos.filter((todo) => !todo.completed).length;
    return (
        <div className={`flex justify-between items-center text-gray-400 text-sm  px-6 py-4`}>
            <p>{itemsLeft} items left</p>
            <div className="hidden md:flex gap-4 font-semibold">
                <p onClick={() => setFilter("all")} className="text-blue-500 cursor-pointer">All</p>
                <p onClick={() => setFilter("active")} className={`${ic==="dark"?'hover:text-white':'hover:text-gray-600'} cursor-pointer transition`}>Active</p>
                <p onClick={() => setFilter("completed")} className={`${ic==="dark"?'hover:text-white':'hover:text-gray-600'} cursor-pointer transition`}>Completed</p>
            </div>
            <p onClick={clearCompleted} className={`${ic==="dark"?'hover:text-white':'hover:text-gray-600'} cursor-pointer transition`}>
                Clear Completed
            </p>
        </div>
    );
}
export default Filterbox;