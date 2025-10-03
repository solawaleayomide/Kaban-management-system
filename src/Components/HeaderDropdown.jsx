import { useDispatch, useSelector } from "react-redux";
import boardIcon from "../assets/icon-board.svg";
import lightIcon from "../assets/icon-light-theme.svg";
import darkIcon from "../assets/icon-dark-theme.svg";
import useDarkMode from "../Hooks/useDarkMode";
import { useState } from "react";
import { Switch } from "@headlessui/react";
import { setBoardActive } from "../Redux/boardsSlice";

function HeaderDropDown({ setOpenDropdown, setBoardModalOpen, setBoardType }) {
  const dispatch = useDispatch();
  const [colorTheme, setTheme] = useDarkMode();
  const [darkSide, setDarkSide] = useState(
    colorTheme === "light" ? true : false
  );

  const handleToggleDarkMode = (checked) => {
    setTheme(colorTheme);
    setDarkSide(checked);
  };

  const boards = useSelector((state) => state.boards);

  return (
    <div
      className="py-10 px-6 absolute left-0 right-0 bottom-[-100vh] top-[4.22rem] bg-[#00000080] md:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpenDropdown(false);
      }}
    >
      {/* Dropdown modal */}
      <div className="bg-white dark:bg-[#2b2c37] shadow-md shadow-[#364e7e1a] w-full py-4 rounded-xl">
        <h3 className="text-gray-600 dark:text-gray-300 font-semibold mx-4 mb-5">
          All Boards ({boards?.length})
        </h3>

        <div>
          {boards.map((board, index) => (
            <div
              key={index}
              onClick={() =>
                dispatch(setBoardActive({ index }), setOpenDropdown(false))
              }
              className={`flex items-center space-x-2 px-5 py-3 cursor-pointer ${
                board.isActive
                  ? "bg-[#635fc7] rounded-r-full text-white mr-8"
                  : "text-gray-600 dark:text-gray-200"
              }`}
            >
              <img src={boardIcon} alt="boardIcon" className="h-4" />
              <p className="font-semibold">{board.name}</p>
            </div>
          ))}
        </div>

        <div
          className="flex items-center space-x-2 text-[#635fc7] px-5 py-3 my-2 cursor-pointer hover:bg-[#635fc71a] dark:hover:bg-white  hover:text-[#635fc7] dark:hover:text-[#635fc7] rounded-r-full mr-8"
          onClick={() => {
            setBoardType("add");
            setBoardModalOpen(true);
            setOpenDropdown(false);
          }}
        >
          <img src={boardIcon} alt="boardIcon" className="h-4" />
          <p className="font-semibold">Add New Board</p>
        </div>

        <div className="mx-2 p-4 space-x-2 bg-slate-100 dark:bg-[#20212c] flex justify-center items-center rounded-lg">
          <img src={lightIcon} alt="lightIcon" />

          <Switch
            checked={darkSide}
            onChange={handleToggleDarkMode}
            className={`${
              darkSide ? "bg-[#635fc7]" : "bg-gray-200"
            } relative inline-flex h-6 w-11 items-center rounded-full`}
          >
            <span
              className={`${
                darkSide ? "translate-x-6" : "translate-x-1"
              } inline-block h-4 w-4 transform rounded-full bg-white transition`}
            />
          </Switch>

          <img src={darkIcon} alt="darkIcon" />
        </div>
      </div>
    </div>
  );
}

export default HeaderDropDown;
