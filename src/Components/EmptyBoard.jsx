import { useState } from "react";
import AddEditBoardModal from "../Modals/AddEditBoardModal";

function EmptyBoard({ type }) {
  const [isModalBoardOpen, setIsModalBoardOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-[#2b2c37] h-screen w-screen flex flex-col items-center justify-center">
      <div className="max-w-md text-center">
        <h3 className="text-gray-500 font-semibold">
          {type === "edit"
            ? "This board is empty. Create a new column to get started"
            : "There are no boards available. Create a new board to get started"}
        </h3>
        <button
          onClick={() => {
            setIsModalBoardOpen(true);
          }}
          className="w-full items-center max-x-xs font-semibold hover:opacity-70 dark:text-white dark:bg-[#635fc7] mt-6 relative text-white bg-[#635fc7] py-2 rounded-full"
        >
          {type === "edit" ? "Add New Column" : "+ Add New Board"}
        </button>
      </div>
      {isModalBoardOpen && (
        <AddEditBoardModal
          type={type}
          setBoardModalOpen={setIsModalBoardOpen}
        />
      )}
    </div>
  );
}

export default EmptyBoard;
