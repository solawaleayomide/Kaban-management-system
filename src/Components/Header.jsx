import { useState } from "react";
import logo from "../assets/logo-mobile.svg";
import iconDown from "../assets/icon-chevron-down.svg";
import iconUp from "../assets/icon-chevron-up.svg";
import elipsis from "../assets/icon-vertical-ellipsis.svg";
import HeaderDropdown from "./HeaderDropdown";
import AddEditBoardModal from "../Modals/AddEditBoardModal";
import { useDispatch, useSelector } from "react-redux";
import AddEditTaskModal from "../Modals/AddEditTaskModal";
import ElipsisMenu from "./ElipsisMenu";
import { deleteBoard, setBoardActive } from "../Redux/boardsSlice";
import DeleteModal from "../Modals/DeleteModal";

function Header({
  boardModalOpen,
  setBoardModalOpen,
  boardType,
  setBoardType,
  openDropdown,
  setOpenDropdown,
}) {
  const dispatch = useDispatch();

  const [openAddEditTask, setOpenAddEditTask] = useState(false);
  const [isElipsis, setIsElipsis] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const boards = useSelector((state) => state.boards);
  const board = boards.find((board) => board.isActive);

  const setOpenEditBoardModal = () => {
    setBoardType("edit");
    setBoardModalOpen(true);
    setIsElipsis(false);
  };

  const setOpenDeletBoardModal = () => {
    setIsDeleteModalOpen(true);
    setIsElipsis(false);
  };

  const onDeleteBtnClick = () => {
    dispatch(deleteBoard());
    dispatch(setBoardActive({ index: 0 }));
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="p-4 fixed left-0 bg-white z-50 right-0 dark:bg-[#2b2c37]">
      <header className="flex justify-between items-center dark:text-white">
        {/* Left side */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="logo" className="h-6 w-6" />
          <h3 className="hidden md:inline-block font-bold md:text-1xl">
            Kaban
          </h3>

          <div className="flex items-center">
            <h3 className="font-semibold md:ml-20">{board?.name}</h3>

            <img
              src={openDropdown ? iconUp : iconDown}
              alt="dropDown Icon"
              className="w-2 ml-2 md:hidden cursor-pointer"
              onClick={() => {
                setIsElipsis(false);
                setOpenDropdown((state) => !state);
              }}
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex space-x-4 items-center md:space-x-6">
          <button
            onClick={() => {
              setIsElipsis(false);
              setOpenDropdown(false);
              setOpenAddEditTask((state) => !state);
            }}
            className="button hidden md:block"
          >
            + Add New Task
          </button>
          <button
            className="button md:hidden"
            onClick={() => {
              setIsElipsis(false);
              setOpenDropdown(false);
              setOpenAddEditTask((state) => !state);
            }}
          >
            +
          </button>

          <img
            src={elipsis}
            alt="elipsis"
            className="cursor-pointer h-5"
            onClick={() => {
              setOpenDropdown(false);
              setIsElipsis((state) => !state); // ✅ no boardType change here
            }}
          />

          {isElipsis && (
            <ElipsisMenu
              setOpenEditBoardModal={setOpenEditBoardModal}
              setOpenDeletBoardModal={setOpenDeletBoardModal}
            />
          )}
        </div>
      </header>

      {openDropdown && (
        <HeaderDropdown
          setBoardType={setBoardType}
          setOpenDropdown={setOpenDropdown}
          setBoardModalOpen={setBoardModalOpen}
        />
      )}

      {boardModalOpen && (
        <AddEditBoardModal
          key={boardType}
          type={boardType}
          setBoardModalOpen={setBoardModalOpen}
        />
      )}

      {openAddEditTask && (
        <AddEditTaskModal type="add" setOpenAddEditTask={setOpenAddEditTask} />
      )}

      {isDeleteModalOpen && (
        <DeleteModal
          title={board?.name}
          onDeleteBtnClick={onDeleteBtnClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
        />
      )}
    </div>
  );
}

export default Header;
