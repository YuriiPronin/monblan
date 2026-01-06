import styled from "styled-components";
import RowCard from "../../../shared/ui/cards/RowCard";
import { rowsData } from "../../../mock/rowsData";

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const RowsView = () => {
  return (
    <List>
      {rowsData.map((item) => (
        <RowCard
          key={item.id}
          image={item.image}
          today_date={item.today_date}
          upload_date={item.upload_date}
          all_likes={item.all_likes}
          all_comments={item.all_comments}
          today_likes={item.today_likes}
          today_comments={item.today_comments}
        />
      ))}
    </List>
  );
};

export default RowsView;
