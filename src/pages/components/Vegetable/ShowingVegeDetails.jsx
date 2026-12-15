import React, { useEffect, useRef } from "react";
import { AiOutlineClose } from "react-icons/ai";
import styled from "styled-components";

const Outline = styled.div`
  display: flex;
  align-items: flex-end;
  position: fixed;
  background-color: rgb(0,0,0,0.5);
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 50;
  overflow: hidden;
`;
const InfoBox = styled.div`
  position: relative;
  background-color: #fff;
  width: 100%;
  max-height: 75vh;
  overflow-y: auto;
  border-radius: 16px 16px 0 0;
  padding: 12px 16px 24px;
`;
const Header = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.3em;
  font-weight: 700;
  margin-bottom: 8px;
`;
const CloseBox = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  cursor: pointer;
`;
const ShowAvailable = styled.div`
  font-size: 1em;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  padding: 10px 4px;
  color: #000;

  &:last-child {
    border-bottom: 1px solid #eee;
  }
`;
const ShowUnavailable = styled.div`
  font-size: 1em;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  padding: 10px 4px;
  color: rgb(0, 0, 0, 0.4);
  
  &:last-child {
    border-bottom: 1px solid #eee;
  }
`;
const MethodBox = styled.div``;
const MethodTitle = styled.div`
  font-size: 1.1em;
  font-weight: 700;
  padding: 8px 0 2px;
`;
const PricesBox =  styled.div``;
const PriceBox = styled.div`
  width: 25%;
  display: flex;
  justify-content: space-between;
`;
const PricesTitle = styled.div`
  font-size: 1.1em;
  font-weight: 700;
  padding: 8px 0 2px;
`;
const BoldText = styled.span`
  font-weight: 700;
`;

const ShowingDetails = ({ Title, Details, Visible }) => {
  const { methods, prices } = Details ? Details : 
  { 
    "methods": [
      {
        "selectMethod": "NA", 
        "available": true
      }
    ],
    "prices": [
      {
        "selectInfo": "NA",
        "price": "NA",
        "available": true
      }
    ]
  };
  const checkClose = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if(!checkClose.current.contains(e.target)) {
        Visible(() => false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    }
  })

  const handleVisible = () => {
    Visible(() => false);
  }

  return (
    <Outline>
      <InfoBox ref={checkClose}>
        <Header>
          {Title}
          <CloseBox onClick={() => handleVisible()}>
            <AiOutlineClose size={20} />
          </CloseBox>
        </Header>

        <MethodBox>
          <MethodTitle>
            煮法
          </MethodTitle>
          {methods && methods.map(method => {
            const { selectMethod, available } = method;

            if(available) {
              return (
                <ShowAvailable key={selectMethod}>
                  {selectMethod}
                </ShowAvailable>
              );
            } else {
              return (
                <ShowUnavailable key={selectMethod}>
                  {selectMethod}
                </ShowUnavailable>
              );
            }
          })}
        </MethodBox>

        <PricesBox>
          <PricesTitle>
            价钱
          </PricesTitle>
          {prices && prices.map(value => {
            const { selectInfo, price, available } = value;

            if(available) {
              return (
                <ShowAvailable key={selectInfo}>
                  {selectInfo}
                  {price > 0 ? 
                    <PriceBox>
                      RM <BoldText>{price}</BoldText>
                    </PriceBox>
                  : <BoldText>{price}</BoldText>  
                  }
                </ShowAvailable>
              );
            } else {
              return (
                <ShowUnavailable key={selectInfo}>
                  {selectInfo}
                  {price > 0 ? 
                    <PriceBox>
                      RM <BoldText>{price}</BoldText>
                    </PriceBox>
                  : <BoldText>{price}</BoldText>  
                  }
                </ShowUnavailable>
              );
            }
          })}
        </PricesBox>
      </InfoBox>
    </Outline>
  );
}

  export default ShowingDetails;
