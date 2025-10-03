import { useEffect, useState } from "react";
import { v4 as uuid4 } from "uuid";
import crossIcon from "../assets/icon-cross.svg";
import { useDispatch, useSelector } from "react-redux";
import { Listbox } from "@headlessui/react";
import { addTask, editTask } from "../Redux/boardsSlice";

function AddEditTaskModal({
  type,
  setOpenAddEditTask,
  pervColIndex = 0,
  taskIndex = null,
  setIsTaskModalOpen,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subtasks, setSubtasks] = useState([
    { title: "", isCompleted: false, id: uuid4() },
    { title: "", isCompleted: false, id: uuid4() },
  ]);

  const dispatch = useDispatch();
  const board = useSelector((state) => state.boards).find(
    (board) => board.isActive
  );
  const columns = board.columns;

  const [status, setStatus] = useState(columns[0]?.name || "");
  const [newColIndex, setNewColIndex] = useState(0);

  useEffect(() => {
    if (type === "edit" && board) {
      const task = board.columns[pervColIndex]?.tasks?.[taskIndex];
      if (task) {
        setTitle(task.title);
        setDescription(task.description);
        setSubtasks(
          task.subtasks.map((subtask) => ({
            ...subtask,
            id: subtask.id || uuid4(),
          }))
        );
        setStatus(task.status);
        setNewColIndex(pervColIndex);
      }
    } else if (type === "add") {
      setTitle("");
      setDescription("");
      setSubtasks([
        { title: "", isCompleted: false, id: uuid4() },
        { title: "", isCompleted: false, id: uuid4() },
      ]);
      setStatus(columns[0]?.name || "");
      setNewColIndex(0);
    }
  }, [type, board, pervColIndex, taskIndex]);

  const handleSubtaskOnChange = (id, newValue) => {
    setSubtasks((perSubtask) => {
      const newState = [...perSubtask];
      const subtask = newState.find((subtask) => subtask.id === id);
      subtask.title = newValue;
      return newState;
    });
  };

  const handleDeleteSubtask = (id) => {
    setSubtasks((perSubtask) =>
      perSubtask.filter((subtask) => subtask.id !== id)
    );
  };

  const handleValidation = () => {
    if (!title.trim()) return false;
    for (let subtask of subtasks) {
      if (!subtask.title.trim()) return false;
    }
    return true;
  };

  const handleOnSubmit = (type) => {
    if (type === "add") {
      dispatch(addTask({ title, description, subtasks, status, newColIndex }));
    } else if (type === "edit") {
      dispatch(
        editTask({
          title,
          description,
          subtasks,
          status,
          prevColIndex: pervColIndex,
          newColIndex,
          taskIndex,
        })
      );
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setOpenAddEditTask(false);
        }
      }}
      className="fixed inset-0 px-2 py-4 overflow-scroll scrollbar-hide z-50 justify-center items-center flex bg-[#00000080]"
    >
      {/* Modal section */}
      <div className="scrollbar-hide overflow-y-scroll max-h-[95vh] my-auto bg-white dark:bg-[#2b2c37] dark:text-white text-gray-600 font-semibold shadow-md shadow-[#364e7e1a] max-w-md mx-auto w-full p-8 rounded-xl">
        <h3 className="text-base">
          {type === "edit" ? "Edit" : "Add New"} Task
        </h3>

        {/* Task name */}
        <div className="mt-6 flex flex-col space-y-2">
          <label className="text-sm dark:text-white text-gray-600">
            Task Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g Take coffee break"
            className="bg-transparent px-4 py-2 outline-none focus:border-0 rounded-md text-xs border border-gray-600 focus:outline-[#635fc7] ring-0"
          />
        </div>

        {/* Description */}
        <div className="mt-6 flex flex-col space-y-2">
          <label className="text-sm dark:text-white text-gray-600">
            Description
          </label>
          <textarea
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g It's always good to take a break, This 15 minute break will recharge the batteries a little"
            className="bg-transparent px-4 py-2 min-h-[100px] outline-none focus:border-0 rounded-md text-xs border border-gray-600 focus:outline-[#635fc7] ring-0"
          />
        </div>

        {/* Subtasks */}
        <div className="mt-6 flex flex-col space-y-2">
          <label className="text-sm dark:text-white text-gray-600">
            Subtasks
          </label>

          {subtasks.map((subtask, index) => (
            <div key={index} className="flex items-center space-x-3 w-full">
              <input
                type="text"
                placeholder="e.g Take a coffee"
                className="bg-transparent flex-grow px-4 py-2 rounded-md text-sm border border-gray-600 focus:outline-[#635fc7] outline-1 ring-0"
                value={subtask.title}
                onChange={(e) => {
                  handleSubtaskOnChange(subtask.id, e.target.value);
                }}
              />
              <img
                src={crossIcon}
                alt="crossIcon"
                className="cursor-pointer w-3 h-3"
                onClick={() => {
                  handleDeleteSubtask(subtask.id);
                }}
              />
            </div>
          ))}

          <button
            onClick={() => {
              setSubtasks((state) => [
                ...state,
                { title: "", isCompleted: false, id: uuid4() },
              ]);
            }}
            className="w-full items-center dark:text-[#635fc7] dark:bg-white text-white bg-[#635fc7] py-2 rounded-full cursor-pointer"
          >
            + Add New Subtask
          </button>
        </div>

        {/* Current status section */}
        {type === "add" && (
          <div className="mt-6 flex flex-col space-y-2">
            <label className="text-sm dark:text-white text-gray-600">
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
                    onClick={() => setNewColIndex(index)} // ✅ track index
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
        )}
        <button
          onClick={() => {
            const isValid = handleValidation();
            if (isValid) {
              handleOnSubmit(type);
              setOpenAddEditTask(false);
            }
          }}
          className="w-full items-center text-white bg-[#635fc7] py-2 rounded-full mt-2"
        >
          {type === "edit" ? "Save Edit" : "Create Task"}
        </button>
      </div>
    </div>
  );
}

export default AddEditTaskModal;
