import { shuffle } from "lodash";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Task from "./Task";
import { dragTask } from "../Redux/boardsSlice";

function Column({ colIndex }) {
  const colors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-blue-500",
    "bg-purple-500",
    "bg-indigo-500",
    "bg-red-500",
    "bg-yellow-500",
    "bg-pink-500",
    "bg-sky-500",
  ];
  const dispatch = useDispatch();
  const [color, setColor] = useState(null);
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);
  const col = activeBoard.columns.find((col, i) => i === colIndex);

  useEffect(() => {
    setColor(shuffle(colors).pop());
  }, [dispatch]);

  const handleOnDragOver = (e) => {
    e.preventDefault();
  };

  const handleOnDrop = (e) => {
    e.preventDefault(); //
    const data = e.dataTransfer.getData("text");
    if (!data) return;

    const { prevColIndex, taskIndex } = JSON.parse(data);

    if (colIndex !== prevColIndex) {
      dispatch(dragTask({ colIndex, prevColIndex, taskIndex }));
    }
  };

  return (
    <div
      onDrop={handleOnDrop}
      onDragOver={handleOnDragOver}
      className="scrollbar-hide mx-5 pt-[90px] min-w-[280px]"
    >
      <span className="font-semibold flex items-center gap-2 tracking-widest   text-[#828fa3]">
        <div className={`rounded-full w-4 h-4 ${color}`} />
        {col?.name} ({col?.tasks?.length})
      </span>

      {col?.tasks?.map((task, index) => (
        <Task key={index} taskIndex={index} colIndex={colIndex} />
      ))}
    </div>
  );
}

export default Column;
