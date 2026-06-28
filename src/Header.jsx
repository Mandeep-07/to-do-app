
import moon from "./assets/icon-moon.svg";
import sun from './assets/icon-sun.svg';

function Header({ic,toggletheme}){
    let icon= ic==="dark"? sun:moon;
    return <div className="flex justify-between items-center mb-4 px-4 py-6 w-[89%] md:w-[37%] mx-auto">
        <div className="text-2xl md:text-3xl text-white font-bold ">T O D O</div>
        <div className="cursor-pointer"><img src={icon} alt="Theme Icon" onClick={toggletheme}></img></div>
    </div>
}
export default Header;
