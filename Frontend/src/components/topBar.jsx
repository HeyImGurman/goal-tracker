import { IoMdAdd } from "react-icons/io";
import { FaRegBell } from "react-icons/fa";
import { IoIosArrowRoundDown } from "react-icons/io";
import Logo from "../assets/logo.png";

function TopBar() {
    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <header className="relative flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white">

            {/* Branding and Date */}
            <div className="flex items-center gap-3 shrink-0">
                <img
                    src={Logo}
                    alt="Kite Studio Logo"
                    className="w-9 h-9 object-contain"
                />

                <h1 className="text-black text-2xl font-space">
                    Kite Studio
                </h1>

                <span className="ml-2 text-black font-space text-sm font-medium whitespace-nowrap">
                    {formattedDate}
                </span>
            </div>

            {/* Task Creation */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white px-4 py-2 border border-gray-300 rounded-lg">
                    <IoMdAdd className="text-xl text-gray-600 shrink-0" />

                    <input
                        type="text"
                        placeholder="Create a team task... (press /)"
                        className="font-instr text-sm outline-none w-[20vw] min-w-[180px]"
                    />
                </div>

                <button className="flex items-center text-sm text-white cursor-pointer font-instr gap-2 bg-[#0037B0] px-4 py-2 rounded-lg hover:bg-[#002D91] transition-colors whitespace-nowrap">
                    Add Task
                </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 shrink-0">

                {/* Notifications */}
                <button className="size-10 cursor-pointer rounded-full border border-gray-200 flex justify-center items-center hover:bg-[#EDEDF9] transition-colors">
                    <FaRegBell className="size-4 text-gray-700" />
                </button>

                {/* User Profile */}
                <button className="h-10 cursor-pointer px-3 font-instr rounded-full border border-gray-200 flex items-center gap-2 hover:bg-[#EDEDF9] transition-colors">
                    <img
                        src={Logo}
                        alt="User profile"
                        className="size-7 border rounded-full object-cover"
                    />

                    <span className="text-sm whitespace-nowrap">
                        Mian Lahi
                    </span>

                    <IoIosArrowRoundDown className="text-lg" />
                </button>
            
            </div>
        </header>
    );
}

export default TopBar;