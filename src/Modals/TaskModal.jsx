import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import elipsis from "../assets/icon-vertical-ellipsis.svg";
import ElipsisMenu from "../Components/ElipsisMenu";
import Subtask from "../Components/Subtask";
import { Listbox } from "@headlessui/react";
import { deleteTask, setTaskStatus } from "../Redux/boardsSlice";
import DeleteModal from "./DeleteModal";
import AddEditTaskModal from "./AddEditTaskModal";

function TaskModal({ colIndex, taskIndex, setIsTaskModalOpen }) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);

  const columns = activeBoard.columns;
  const col = columns.find((column, i) => colIndex === i);
  const task = col.tasks.find((col, i) => taskIndex === i);
  const subtasks = task.subtasks;

  let completed = 0;
  subtasks.forEach((subtask) => {
    if (subtask.isCompleted) {
      completed++;
    }
  });

  const [status, setStatus] = useState(task.status);
  const [newColIndex, setNewColIndex] = useState(columns.indexOf(col));
  const [elipsisMenuOpen, setElipsisMenuOpen] = useState(false);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const setOpenEditBoardModal = () => {
    setIsAddTaskModalOpen(true);
    setElipsisMenuOpen(false);
  };

  const setOpenDeletBoardModal = () => {
    setElipsisMenuOpen(false);
    setIsDeleteModalOpen(true);
  };

  const onClose = (e) => {
    if (e.target === e.currentTarget) {
      setIsTaskModalOpen(false);
    }

    dispatch(setTaskStatus({ taskIndex, colIndex, newColIndex, status }));

    // setIsTaskModalOpen(false);
  };

  const onDeleteBtnClick = () => {
    dispatch(deleteTask({ taskIndex, colIndex }));
    setIsDeleteModalOpen(false);
    setIsTaskModalOpen(false);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 px-2 py-4 overflow-scroll scrollbar-hide z-50 justify-center items-center flex bg-[#00000080]"
    >
      {/* Modal section */}
      <div className="scrollbar-hide overflow-y-scroll max-h-[95vh] my-auto bg-white dark:bg-[#2b2c37] text-gray-600 dark:text-white font-semibold shadow-md shadow-[#364e7e1a] max-w-md mx-auto w-full px-8 py-8 rounded-xl">
        <div className="relative flex justify-between  w-full items-center">
          <h1 className="text-lg font-semibold">{task.title}</h1>

          <img
            src={elipsis}
            alt="elipsis"
            className=" cursor-pointer h-4"
            onClick={() => {
              setElipsisMenuOpen((state) => !state);
            }}
          />
          {elipsisMenuOpen && (
            <ElipsisMenu
              setOpenEditBoardModal={setOpenEditBoardModal}
              setOpenDeletBoardModal={setOpenDeletBoardModal}
              type="Task"
            />
          )}
        </div>

        <p className="text-gray-500 tracking-wide text-sm pt-6">
          {task.description}
        </p>

        <p className="pt-6 text-gray-500 tracking-widest text-sm">
          Subtasks ({completed}) of ({subtasks.length})
        </p>

        {/* Subtasks section */}
        <div className="mt-3 space-y-2">
          {subtasks.map((subtask, index) => (
            <Subtask
              key={index}
              index={index}
              taskIndex={taskIndex}
              colIndex={colIndex}
            />
          ))}
        </div>

        {/* Current status section */}
        <div className="mt-8 flex flex-col space-y-3">
          <label className="text-sm dark:text-white text-gray-500">
            Current Status
          </label>

          <Listbox value={status} onChange={(val) => setStatus(val)}>
            <Listbox.Button className="w-full flex items-center justify-between rounded-md border border-gray-300 p-2 text-sm bg-white dark:bg-[#2b2c37] dark:text-white">
              {status}
            </Listbox.Button>

            <Listbox.Options className="mt-2 rounded-md shadow-lg bg-white dark:bg-[#2b2c37] border border-gray-300">
              {columns.map((column, index) => (
                <Listbox.Option
                  key={index}
                  value={column.name}
                  onClick={() => setNewColIndex(index)} // track index
                  className={({ active }) =>
                    `cursor-pointer select-none px-4 py-2 text-sm rounded-md ${
                      active
                        ? "bg-[#635fc7] text-white"
                        : "text-gray-700 dark:text-gray-200"
                    }`
                  }
                >
                  {column.name}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Listbox>
        </div>
      </div>

      {isAddTaskModalOpen && (
        <AddEditTaskModal
          setOpenAddEditTask={setIsAddTaskModalOpen}
          type="edit"
          taskIndex={taskIndex}
          pervColIndex={colIndex}
          setIsTaskModalOpen={setIsTaskModalOpen}
        />
      )}

      {isDeleteModalOpen && (
        <DeleteModal
          title={task.title}
          type="task"
          onDeleteBtnClick={onDeleteBtnClick}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
        />
      )}
    </div>
  );
}

export default TaskModal;
