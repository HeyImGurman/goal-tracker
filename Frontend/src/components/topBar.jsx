import { IoMdAdd } from "react-icons/io";
import { FaRegBell } from "react-icons/fa";
import Logo from "../assets/logo.png";
import { IoIosArrowRoundDown } from "react-icons/io";

function TopBar() {
    const today = new Date();

    const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

    return (
        <div className="relative flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-white">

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

                <div className="flex flex-col ml-2">
                <span className="text-black font-space text-sm font-medium">
                {formattedDate}
                </span>
</div>
            </div>

            {/* Centered Task Creation */}
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-3">

                <div className="flex items-center gap-2 bg-white px-4 py-2 border border-gray-300 rounded-lg">
                    <IoMdAdd className="text-xl text-gray-600 shrink-0" />

                    <input
                        type="text"
                        placeholder="Create a team task... (press /)"
                        className="font-instr text-sm outline-none w-[25vw] min-w-[180px]"
                    />
                </div>

                <button className="flex items-center text-sm text-white cursor-pointer font-instr gap-2 bg-[#0037B0] px-4 py-2 rounded-lg hover:bg-[#002D91] transition-colors">
                    Add Task
                </button>

            </div>

            {/* Notifications */}
            <button className="bg-white cursor-pointer p-3 rounded-full border border-gray-200 flex justify-center items-center hover:bg-[#EDEDF9] transition-colors">
                <FaRegBell className="size-5 text-gray-700" />
            </button>

            {/* User Info and Menu */}
            <div className="bg-white cursor-pointer p-3 font-instr rounded-full border border-gray-200 flex justify-center items-center hover:bg-[#EDEDF9] transition-colors">
                <img
                    src={Logo}
                    alt="Kite Studio Logo"
                    className="size-[2vw] border rounded-full"
                />
                
                <span className="flex justify-center items-center">
                <p className="ml-2 mr-2">Mian Lahi</p>
                <IoIosArrowRoundDown />
                </span>
            </div>

        </div>
    );
}

export default TopBar;