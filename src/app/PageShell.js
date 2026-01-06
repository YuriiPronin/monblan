import styled from "styled-components";

export const PageShell = styled.div`
  min-height: 100vh;
  position: relative;
  background-color: #f4f4f4;
  overflow-x: hidden;
`;

export const TopDecoration = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
  user-select: none;

  width: 46.3vw;
  max-width: 689px;
  aspect-ratio: 689 / 483;

  @media (max-width: 768px) {
    width: 70vw;
  }
`;


export const BottomDecoration = styled.img`
  position: absolute;
  right: 0;
  bottom: 42px;
  z-index: 0;
  pointer-events: none;
  user-select: none;

  width: 21.2vw;
  max-width: 315px;
  aspect-ratio: 315 / 368;

  @media (max-width: 768px) {
    width: 45vw;
    bottom: 16px;
  }
`;

