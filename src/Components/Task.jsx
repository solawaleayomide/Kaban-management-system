import { useState } from "react";
import { useSelector } from "react-redux";
import TaskModal from "../Modals/TaskModal";

function Task({ taskIndex, colIndex }) {
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);

  const columns = activeBoard?.columns || [];
  const col = columns[colIndex];

  const task = col?.tasks?.[taskIndex];
  // console.log(task);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  let completed = 0;
  let subtasks = task?.subtasks || [];
  subtasks.forEach((subtask) => {
    if (subtask.isCompleted) {
      completed++;
    }
  });

  const handleOnDrag = (e) => {
    e.dataTransfer.setData(
      "text",
      JSON.stringify({ taskIndex, prevColIndex: colIndex })
    );
  };

  return (
    <div>
      <div
        onDragStart={handleOnDrag}
        draggable
        onClick={() => setIsTaskModalOpen(true)}
        className="w-[280px] first:my-5 rounded-lg bg-white dark:bg-[#2b2c37] shadow-[#364e7e1a] py-6 px-3 shadow-lg hover:text-[#635fc7] dark:text-white text-gray-500 dark:hover:text-[#635fc7] cursor-pointer"
      >
        <p className="font-semibold">{task.title}</p>
        <p className="font-semibold text-xs mt-2">
          {completed} of {subtasks.length} completed tasks
        </p>
      </div>

      {isTaskModalOpen && (
        <TaskModal
          colIndex={colIndex}
          taskIndex={taskIndex}
          setIsTaskModalOpen={setIsTaskModalOpen}
        />
      )}
    </div>
  );
}

export default Task;
