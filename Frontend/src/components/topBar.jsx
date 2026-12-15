import { IoMdAdd } from "react-icons/io";
import { FaRegBell } from "react-icons/fa";
import Logo from "../assets/logo.png";

function TopBar() {
    const today = new Date();

    return (
        <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white">

            {/* Branding and Date */}
            <div className="flex items-center gap-3">
                <img
                    src={Logo}
                    alt="Kite Studio Logo"
                    className="w-9 h-9 object-contain"
                />

                <h1 className="text-black text-2xl font-space">
                    Kite Studio
                </h1>

                <span className="text-black/60 font-space text-sm ml-2">
                    {today.toDateString()}
                </span>
            </div>

            {/* Task Creation */}
            <div className="flex items-center gap-3">

                <div className="flex items-center gap-2 bg-white px-4 py-2 border border-gray-300 rounded-lg">
                    <IoMdAdd className="text-xl text-gray-600 shrink-0" />

                    <input
                        type="text"
                        placeholder="Create a team task... (press /)"
                        className="font-instr text-sm outline-none w-[25vw] min-w-[180px]"
                    />
                </div>

                <button className="flex items-center text-sm text-white font-instr gap-2 bg-[#0037B0] px-4 py-2 rounded-lg hover:bg-[#002D91] transition-colors">
                    Add Task
                </button>

                {/* Notifications */}
                <button className="bg-white p-3 rounded-full border border-gray-200 flex justify-center items-center hover:bg-[#EDEDF9] transition-colors">
                    <FaRegBell className="size-5 text-gray-700" />
                </button>

            </div>

        </div>
    );
}

export default TopBar;