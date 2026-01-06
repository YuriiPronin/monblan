import styled from "styled-components";
import TileCard from "../../../shared/ui/cards/TileCard";
import { tilesData } from "../../../mock/tilesData";

const Grid = styled.div`
  display: grid;
  gap: 18px;

  grid-template-columns: repeat(4, minmax(0, 1fr));

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const TilesView = () => {
  return (
    <Grid>
      {tilesData.map((item) => (
        <TileCard key={item.id} {...item} />
      ))}
    </Grid>
  );
};

export default TilesView;
