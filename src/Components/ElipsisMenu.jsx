function ElipsisMenu({
  type = "Boards",
  setOpenEditBoardModal,
  setOpenDeletBoardModal,
}) {
  return (
    <div
      className={
        type === "Boards"
          ? " absolute top-20 right-5 "
          : "absolute top-6 right-4"
      }
    >
      <div className="flex justify-end items-center">
        <div className="w-50 text-sm z-50 font-medium shadow-md shadow-[#364e7e1a] bg-white dark:bg-[#20212c] space-y-4 px-4 py-5 rounded-lg h-auto pr-12">
          <p
            className="cursor-pointer dark:text-gray-600 text-gray-700"
            onClick={() => {
              setOpenEditBoardModal();
            }}
          >
            Edit {type}
          </p>

          <p
            className="cursor-pointer text-red-500"
            onClick={() => setOpenDeletBoardModal()}
          >
            Delete {type}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ElipsisMenu;
