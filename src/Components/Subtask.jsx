import { useDispatch, useSelector } from "react-redux";
import { setSubtaskCompleted } from "../Redux/boardsSlice";

function Subtask({ index, taskIndex, colIndex }) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);

  const columns = activeBoard.columns;
  const col = columns.find((column, i) => colIndex === i);
  const task = col.tasks.find((col, i) => taskIndex === i);
  const subtasks = task.subtasks.find((subtask, i) => i === index);
  const checked = subtasks.isCompleted;

  const onChange = () => {
    dispatch(setSubtaskCompleted({ index, taskIndex, colIndex }));
  };

  return (
    <div className="w-full flex hover:bg-[#635fc740] dark:hover:bg-[#635fc740] rounded-md relative items-center justify-start dark:bg-[#20212c] p-3 gap-4 bg-[#f4f7fd] cursor-pointer">
      <input
        type="checkbox"
        className="w-4 h-4 accent-[#635fc7] "
        checked={checked}
        onChange={onChange}
      />
      <p className={checked && "line-through opacity-30"}>{subtasks.title}</p>
    </div>
  );
}

export default Subtask;
