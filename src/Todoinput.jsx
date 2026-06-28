import { useState } from "react";
function Todoinput({ic,addTodo}){
    const [text, setText] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    return <div className={` ${ic==="dark"?'bg-[#25273c] text-white':'bg-white text-gray-900'} mb-6 flex rounded-sm w-[85%] md:w-[35%] mx-auto  p-4`}>
        <div className={`${ic==="dark"?'border-gray-600':'border-gray-300'} mr-4 border rounded-full h-6 w-6`}></div>
        <input
        className={`${ic==="dark"?'placeholder:text-gray-300':'placeholder:text-gray-400'} outline-none`}
            type="text"
            placeholder={isFocused ? "Currently typing..." : "Create a new todo..."}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === "Enter" && text.trim() !== "") {
                addTodo(text);
                setText("");
                }
            }}
        />
    </div>
}

export default Todoinput;