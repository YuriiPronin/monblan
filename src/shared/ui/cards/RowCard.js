import styled from "styled-components";

import like_icon from "../../../images/icons/heart.svg";
import comment_icon from "../../../images/icons/comment.svg";

const Wrap = styled.div`
  width: 100%;
  background: #fff;

  display: flex;
  align-items: center;

  overflow: hidden;

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Image = styled.img`
  width: 86px;
  height: 86px;
  object-fit: cover;
  flex: 0 0 86px;

  @media (max-width: 560px) {
    width: 100%;
    height: 160px;
    flex: none;
  }
`;

const Content = styled.div`
  flex: 1;
  min-width: 0;
  padding: 16px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 768px) {
    padding: 14px 16px;
    gap: 16px;
  }

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }
`;

const ContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;

  @media (max-width: 560px) {
    width: 100%;
  }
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

const MetricBlock = styled.div`
  display: flex;
  gap: 18px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 12px;
  }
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

const RowCard = ({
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
        <ContentBlock>
          <ContentTitle>Today</ContentTitle>
          <MetricBlock>
            <MetricSubBlock>
              <Icon src={like_icon} alt="like icon" />
              <ContentText>{all_likes}</ContentText>
            </MetricSubBlock>

            <MetricSubBlock>
              <Icon src={comment_icon} alt="comment icon" />
              <ContentText>{all_comments}</ContentText>
            </MetricSubBlock>
          </MetricBlock>
        </ContentBlock>

        <ContentBlock>
          <ContentTitle>{today_date}</ContentTitle>
          <MetricBlock>
            <MetricSubBlock>
              <Icon src={like_icon} alt="like icon" />
              <ContentText>{today_likes}</ContentText>
            </MetricSubBlock>

            <MetricSubBlock>
              <Icon src={comment_icon} alt="comment icon" />
              <ContentText>{today_comments}</ContentText>
            </MetricSubBlock>
          </MetricBlock>
        </ContentBlock>

        <ContentBlock>
          <ContentTitle>Image upload</ContentTitle>
          <ContentText>{upload_date}</ContentText>
        </ContentBlock>
      </Content>
    </Wrap>
  );
};

export default RowCard;
