import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import crossIcon from "../assets/icon-cross.svg";
import { useDispatch, useSelector } from "react-redux";
import { addBoard, editBoard } from "../Redux/boardsSlice";

function AddEditBoardModal({ setBoardModalOpen, type }) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);

  const [name, setName] = useState("");
  const [newColumns, setNewColumns] = useState([
    { name: "Todo", tasks: [], id: uuidv4() },
    { name: "Doing", tasks: [], id: uuidv4() },
  ]);

  useEffect(() => {
    console.log("Modal opened, type =", type);
    if ((type === "edit" || type === "add-column") && activeBoard) {
      setName(activeBoard.name);
      setNewColumns(
        activeBoard.columns.map((col) => ({
          ...col,
          id: col.id || uuidv4(),
        }))
      );
    }

    if (type === "add") {
      setName("");
      setNewColumns([
        { name: "Todo", tasks: [], id: uuidv4() },
        { name: "Doing", tasks: [], id: uuidv4() },
      ]);
    }
  }, [type]);

  const handleColumnOnChange = (id, newValue) => {
    setNewColumns((perCol) => {
      const newState = [...perCol];
      const column = newState.find((col) => col.id === id);
      if (column) column.name = newValue;
      return newState;
    });
  };

  const handleDeleteColumn = (id) => {
    setNewColumns((perCol) => perCol.filter((col) => col.id !== id));
  };

  const handleValidation = () => {
    if (!name.trim()) return false;
    for (let col of newColumns) {
      if (!col.name.trim()) return false;
    }
    return true;
  };

  const handleOnSubmit = () => {
    setBoardModalOpen(false);
    if (type === "add") {
      dispatch(addBoard({ name, newColumns }));
    } else {
      dispatch(editBoard({ name, newColumns }));
    }
  };

  return (
    <div
      className="fixed inset-0 px-2 py-4 overflow-scroll scrollbar-hide z-50 justify-center items-center flex bg-[#00000080]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setBoardModalOpen(false);
        }
      }}
    >
      {/* Modal section */}
      <div className="overflow-y-scroll scrollbar-hide max-h-[95vh] bg-white dark:bg-[#2b2c37] text-black dark:text-white font-semibold shadow-md shadow-[#364e7e1a] max-w-md mx-auto w-full px-8 py-8 rounded-xl">
        <h3 className="text-base">
          {type === "edit" ? "Edit" : "Add New"}{" "}
          {type === "add-column" ? "Column" : "Board"}
        </h3>

        {/* Board name */}
        {(type === "edit" || type === "add") && activeBoard && (
          <div className="mt-6 flex flex-col space-y-3">
            <label className="text-sm dark:text-white text-gray-500">
              Board Name
            </label>
            <input
              type="text"
              className="bg-transparent px-4 py-2 rounded-md text-sm border border-gray-600 focus:outline-[#635fc7] outline-1 ring-0"
              placeholder="e.g Web design"
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="board-name-input"
            />
          </div>
        )}

        {/* Board columns */}
        <div className="mt-6 flex flex-col space-y-3">
          <label className="text-sm dark:text-white text-gray-500">
            Board Columns
          </label>

          {newColumns.map((column) => (
            <div key={column.id} className="flex items-center w-full space-x-3">
              <input
                type="text"
                className="bg-transparent flex-grow px-4 py-2 rounded-md text-sm border border-gray-600 focus:outline-[#635fc7] outline-1 ring-0"
                value={column.name}
                onChange={(e) =>
                  handleColumnOnChange(column.id, e.target.value)
                }
              />
              <img
                src={crossIcon}
                alt="crossIcon"
                className="cursor-pointer w-3 h-3"
                onClick={() => handleDeleteColumn(column.id)}
              />
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="mt-4 flex flex-col space-y-3">
          <button
            className="w-full items-center hover:opacity-75 dark:text-[#635fc7] dark:bg-white text-white bg-[#635fc7] py-2 rounded-full"
            onClick={() =>
              setNewColumns((state) => [
                ...state,
                { name: "", tasks: [], id: uuidv4() },
              ])
            }
          >
            + Add New Column
          </button>

          <button
            className="w-full items-center hover:opacity-75 dark:text-white dark:bg-[#635fc7] text-white bg-[#635fc7] py-2 rounded-full"
            onClick={() => {
              if (handleValidation()) handleOnSubmit();
            }}
          >
            {type === "add" ? "Create New Board" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddEditBoardModal;
