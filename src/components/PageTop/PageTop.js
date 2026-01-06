import styled from "styled-components";
import "react-datepicker/dist/react-datepicker.css";
import { useState, forwardRef } from "react";
import { createPortal } from "react-dom";

import DatePicker from "react-datepicker";

import logo from "../../images/icons/logo.svg";

const Wrap = styled.div`
  width: 100%;
  position: relative;
  z-index: 1;

  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);

  padding: 32px 0;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.4);

  @media (max-width: 768px) {
    background: rgba(255, 255, 255, 0.65);
  }
`;

const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 86px;

  @media (max-width: 1024px) {
    gap: 40px;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
    justify-content: center;
    gap: 24px;
  }

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
  }
`;

const Logo = styled.img`
  width: 138px;
  height: 138px;
  flex: 0 0 138px;

  @media (max-width: 768px) {
    width: 96px;
    height: 96px;
    flex-basis: 96px;
  }

  @media (max-width: 480px) {
    width: 72px;
    height: 72px;
    flex-basis: 72px;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;

  width: auto;
  min-width: 0;

  @media (max-width: 560px) {
    align-items: center;
  }
`;

const TitleBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 16px;

  align-items: center;
`;

const Title = styled.p`
  font-family: "Montserrat";
  font-size: 24px;
  font-weight: 500;
  line-height: 100%;
  color: #000;
`;

const TitleDate = styled.div`
  width: fit-content;
  height: 28px;
  padding: 4px 12px 7px 12px;
  border: 1px solid #3d8eda;
  border-radius: 2px;

  font-size: 13px;
  font-weight: 400;
  color: #3d8eda;
`;

const MetricBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
`;

const MetricPosts = styled.p`
  font-size: 14px;
  font-weight: 700;
  line-height: 100%;
  color: #000;

  margin-right: 28px;
`;

const MetricFollowers = styled.p`
  font-size: 14px;
  font-weight: 700;
  line-height: 100%;
  color: #000;

  margin-right: 17px;
`;

const MetricFollowing = styled.p`
  font-size: 14px;
  font-weight: 700;
  line-height: 100%;
  color: #000;
`;

const DateBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
`;

const DateTitle = styled.p`
  font-size: 16px;
  font-weight: 400;
  line-height: 100%;

  margin-right: 11px;
`;

const DatePickerBlock = styled.div`
  display: flex;
  gap: 24px;

  @media (max-width: 740px) {
    flex-direction: column;
    align-items: center;
    gap: 24px;
  }
`;

const InputWrapper = styled.div`
  width: 162px;
  height: 28px;
  display: flex;
  align-items: center;

  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
`;

const Input = styled.input`
  border: none;
  outline: none;

  flex: 1;
  min-width: 0;

  padding: 10px 12px;
  font-size: 14px;
`;

const IconButton = styled.button`
  width: 24px;
  height: 100%;
  flex: 0 0 44px;

  border: none;
  background: #f2f2f2;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;
`;

const PopperPortal = ({ children }) => createPortal(children, document.body);

const CustomDateInput = forwardRef(({ value, onClick, placeholder }, ref) => (
  <InputWrapper onClick={onClick}>
    <Input ref={ref} value={value} placeholder={placeholder} readOnly />

    <IconButton type="button">✕</IconButton>

    <IconButton type="button">📅</IconButton>
  </InputWrapper>
));

const PageTop = () => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  return (
    <Wrap>
      <Inner>
        <Logo src={logo} alt="logo image" />
        <Content>
          <TitleBlock>
            <Title>monblanproject</Title>
            <TitleDate>Start on 17-02-2016</TitleDate>
          </TitleBlock>

          <MetricBlock>
            <MetricPosts>870 posts</MetricPosts>
            <MetricFollowers>11,787 followers</MetricFollowers>
            <MetricFollowing>112 following</MetricFollowing>
          </MetricBlock>

          <DateBlock>
            <DateTitle>Date</DateTitle>

            <DatePickerBlock>
              <DatePicker
                selected={fromDate}
                onChange={(date) => setFromDate(date)}
                placeholderText="From"
                dateFormat="MM-dd-yyyy"
                customInput={<CustomDateInput />}
                popperContainer={PopperPortal}
              />

              <DatePicker
                selected={toDate}
                onChange={(date) => setToDate(date)}
                placeholderText="To"
                dateFormat="MM-dd-yyyy"
                customInput={<CustomDateInput />}
                popperContainer={PopperPortal}
              />
            </DatePickerBlock>
          </DateBlock>
        </Content>
      </Inner>
    </Wrap>
  );
};

export default PageTop;
