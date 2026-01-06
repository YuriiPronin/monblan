import styled from "styled-components";
import { useState } from "react";

import TilesIcon from "../../shared/ui/icons/TilesIcon";
import RowsIcon from "../../shared/ui/icons/RowsIcon";

import RowsView from "./components/RowsView";
import TilesView from "./components/TilesView";

const ToggleBlock = styled.div`
  width: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 21px;
`;

const ToggleButton = styled.button`
  border: none;
  background: none;
  padding: 6px;
  cursor: pointer;

  color: ${({ $active }) => ($active ? "#2F80ED" : "#BDBDBD")};

  &:hover {
    color: #2f80ed;
  }
`;

const Button = styled.button`
  width: fit-content;
  margin: 33px auto 0;
  padding: 8px 26px;

  border: 1px solid #929292;
  border-radius: 14px;
  background: transparent;

  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: #929292;

  text-transform: uppercase;

  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #2f80ed;
    color: #2f80ed;
  }

  &:active {
    transform: translateY(1px);
  }

  @media (max-width: 768px) {
    margin-top: 24px;
    padding: 10px 28px;
    font-size: 12px;
  }

  @media (max-width: 560px) {
    padding: 12px 32px;
    font-size: 13px;
  }
`;

const LoadMoreWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const GalleryPage = () => {
  const [viewMode, setViewMode] = useState("rows");

  return (
    <>
      <ToggleBlock>
        <ToggleButton
          type="button"
          $active={viewMode === "tiles"}
          aria-pressed={viewMode === "tiles"}
          onClick={() => setViewMode("tiles")}
        >
          <TilesIcon />
        </ToggleButton>

        <ToggleButton
          type="button"
          $active={viewMode === "rows"}
          aria-pressed={viewMode === "rows"}
          onClick={() => setViewMode("rows")}
        >
          <RowsIcon />
        </ToggleButton>
      </ToggleBlock>

      {viewMode === "rows" ? <RowsView /> : <TilesView />}

      <LoadMoreWrapper>
        <Button>Load more</Button>
      </LoadMoreWrapper>
    </>
  );
};

export default GalleryPage;
