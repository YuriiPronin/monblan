import styled from "styled-components";

export const PageContainer = styled.div`
  position: relative;

  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 80px;

  @media (max-width: 768px) {
    padding: 24px 16px 64px;
  }
`;
