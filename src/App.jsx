import { useState } from "react";
import Header from "./Components/Header";
import Center from "./Components/Center";
import { useDispatch, useSelector } from "react-redux";
import { setBoardActive } from "./Redux/boardsSlice";
import EmptyBoard from "./Components/EmptyBoard";

function App() {
  const [boardType, setBoardType] = useState("add");

  const [openDropdown, setOpenDropdown] = useState(false);
  const [boardModalOpen, setBoardModalOpen] = useState(false);

  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const activeBoard = boards.find((board) => board.isActive);

  if (!activeBoard && boards.length > 0) {
    dispatch(setBoardActive({ index: 0 }));
  }

  return (
    <div className="overflow-hidden overflow-x-scroll scrollbar-hide">
      <>
        {boards.length > 0 ? (
          <>
            {/* Header section */}
            <Header
              boardType={boardType}
              setBoardType={setBoardType}
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
              boardModalOpen={boardModalOpen}
              setBoardModalOpen={setBoardModalOpen}
            />

            {/* Center section */}
            <Center
              setBoardType={setBoardType}
              setOpenDropdown={setOpenDropdown}
              boardModalOpen={boardModalOpen}
              setBoardModalOpen={setBoardModalOpen}
            />
          </>
        ) : (
          <>
            <EmptyBoard type="add" />
          </>
        )}
      </>
    </div>
  );
}

export default App;
