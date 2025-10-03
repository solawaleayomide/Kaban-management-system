function DeleteModal({
  type = "board",
  title,
  onDeleteBtnClick,
  setIsDeleteModalOpen,
}) {
  return (
    //   Modal container
    <div
      className="fixed inset-0 px-2 py-4 overflow-scroll scrollbar-hide z-50 justify-center items-center flex bg-[#00000080]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setIsDeleteModalOpen(false);
        }
      }}
    >
      {/* Delete Modal */}
      <div className="scrollbar-hide overflow-y-scroll max-h-[95vh] my-auto dark:bg-[#2b2c37] bg-white text-gray-600 dark:text-white max-w-md w-full px-8 py-8 rounded-xl">
        <h3 className="font-semibold text-red-500 text-sm">
          Delete this {type} ?
        </h3>

        <p className="text-gray-500 font-semibold tracking-wide text-xs pt-4">
          Are you sure you want to delete the "{title}" task and its subtasks?
          This action cannot be reversed.
        </p>

        <div className="flex w-full mt-4 items-center justify-center space-x-4">
          <button
            onClick={onDeleteBtnClick}
            className="w-full items-center text-white hover:opacity-75 bg-red-500 py-2 rounded-full text-sm"
          >
            Delete
          </button>

          <button
            onClick={() => setIsDeleteModalOpen(false)}
            className="w-full items-center text-[#635fc7] hover:opacity-75 bg-[#635fc71a] py-2 rounded-full text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
