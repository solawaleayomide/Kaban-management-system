import { useDispatch, useSelector } from "react-redux";
import useDarkMode from "../Hooks/useDarkMode";
import { useState } from "react";
import { setBoardActive } from "../Redux/boardsSlice";
import boardIcon from "../assets/icon-board.svg";
import lightIcon from "../assets/icon-light-theme.svg";
import darkIcon from "../assets/icon-dark-theme.svg";
import { Switch } from "@headlessui/react";
import showSidebarIcon from "../assets/icon-show-sidebar.svg";
import hideSidebarIcon from "../assets/icon-hide-sidebar.svg";

function Sidebar({
  isSideBarOpen,
  setIsSideBarOpen,
  setBoardType,
  setBoardModalOpen,
}) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);

  const [colorTheme, setTheme] = useDarkMode();
  const [darkSide, setDarkSide] = useState(
    colorTheme === "light" ? true : false
  );

  const handleToggleDarkMode = (checked) => {
    setTheme(colorTheme);
    setDarkSide(checked);
  };

  return (
    <div>
      <div
        className={
          isSideBarOpen
            ? "min-w-[261px] bg-white dark:bg-[#2b2c37] fixed top-[65px] items-center left-0 z-20 h-screen"
            : "bg-[#635fc7] dark:bg-[#2b2c37] dark:hover:bg-[#635fc7] top-auto bottom-10 justify-center items-center hover:opacity-80 cursor-pointer p-0 transition duration-300 transform fixed w-[56px] h-[48px] rounded-r-full"
        }
      >
        <div className="mt-[1.3rem]">
          {isSideBarOpen ? (
            <div className="flex flex-col justify-between md:h-[90vh] lg:h-[87vh]">
              <div>
                <h3 className="dark:text-gray-300 text-gray-600 font-semibold mx-4 mb-8">
                  ALL BOARDS ({boards?.length})
                </h3>

                <div className="flex flex-col justify-between">
                  <div>
                    {boards.map((board, index) => (
                      <div
                        key={index}
                        onClick={() => dispatch(setBoardActive({ index }))}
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

                    <div
                      onClick={() => {
                        setBoardType("add");
                        setBoardModalOpen(true);
                      }}
                      className="flex items-center space-x-2 text-[#635fc7] px-5 py-3 my-2 cursor-pointer hover:bg-[#635fc71a] dark:hover:bg-white  hover:text-[#635fc7] dark:hover:text-[#635fc7] rounded-r-full mr-8"
                    >
                      <img src={boardIcon} alt="boardIcon" className="h-4" />
                      <p className="font-semibold">Add New Board</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="mx-2 p-4 space-x-2 bg-slate-100 dark:bg-[#20212c] flex justify-center items-center rounded-lg ">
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

                {/* sidebar hide/show */}
                <div
                  onClick={() => {
                    setIsSideBarOpen((state) => !state);
                  }}
                  className="flex items-center bottom-24 text-sm font-semibold rounded-r-full hover:text-[#635fc7] cursor-pointer mr-8 px-8 py-4 hover:bg-[#635fc71a] dark:hover:bg-white space-x-6 justify-center my-4 text-gray-500 "
                >
                  <img
                    src={hideSidebarIcon}
                    alt="hideSidebarIcon"
                    className="min-w-[20px]"
                  />
                  <p>Hide Sidebar</p>
                </div>
              </div>
            </div>
          ) : (
            <div
              onClick={() => {
                setIsSideBarOpen((state) => !state);
              }}
              className="absolute"
            >
              <img
                src={showSidebarIcon}
                alt="showSidebarIcon"
                className="min-w-[20px] ml-2"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
