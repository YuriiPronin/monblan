import styled from "styled-components";
import like_icon from "../../../images/icons/heart.svg";
import comment_icon from "../../../images/icons/comment.svg";

const Wrap = styled.div`
  width: 100%;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;

  display: flex;
  flex-direction: column;
`;

const Image = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;

  @media (max-width: 560px) {
    aspect-ratio: 4 / 3;
  }
`;

const Content = styled.div`
  padding: 12px 12px 18px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const GapDiv = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
`;

const ContentBlock = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
`;

const ContentTitle = styled.p`
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
`;

const ContentText = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
`;

const MetricSubBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Icon = styled.img`
  width: 18px;
  height: 18px;
`;

const TileCard = ({
  image,
  today_date,
  upload_date,
  all_likes,
  all_comments,
  today_likes,
  today_comments,
}) => {
  return (
    <Wrap>
      <Image src={image} alt="card image" />

      <Content>
        <GapDiv>
          <ContentBlock>
            <ContentTitle>Today</ContentTitle>
            <ContentTitle>{today_date}</ContentTitle>
          </ContentBlock>

          <ContentBlock>
            <MetricSubBlock>
              <Icon src={like_icon} alt="like icon" />
              <ContentText>{all_likes}</ContentText>
            </MetricSubBlock>

            <MetricSubBlock>
              <Icon src={like_icon} alt="like icon" />
              <ContentText>{today_likes}</ContentText>
            </MetricSubBlock>
          </ContentBlock>

          <ContentBlock>
            <MetricSubBlock>
              <Icon src={comment_icon} alt="comment icon" />
              <ContentText>{all_comments}</ContentText>
            </MetricSubBlock>

            <MetricSubBlock>
              <Icon src={comment_icon} alt="comment icon" />
              <ContentText>{today_comments}</ContentText>
            </MetricSubBlock>
          </ContentBlock>
        </GapDiv>

        <ContentBlock>
          <ContentTitle>Image upload</ContentTitle>
          <ContentTitle>{upload_date}</ContentTitle>
        </ContentBlock>
      </Content>
    </Wrap>
  );
};

export default TileCard;
