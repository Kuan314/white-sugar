import React, { Suspense, lazy, useState } from "react";
import styled from "styled-components";
import ShowingDetails from "./ShowingDetails";
import Loading from "./Loading";
// import ShowingFoodPhoto from "./ShowingFoodPhoto";

const Box = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 8px 12px;

  @media only screen and (min-width: 375px) {
    grid-template-columns: 1fr 1fr;
  }
`;
const Title = styled.div`
  font-size: 1.3em;
  font-weight: 700;
  color: #222;
  padding: 16px 16px 4px;
  scroll-margin-top: var(--nav-height, 300px);
`;
const Card = styled.div`
  background-color: #fff;
  border: 1px solid #eee;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: end;
  position: relative;
`;
const ShowAvailable = styled(Card)`
  cursor: pointer;
`;
const ShowUnavailable = styled(Card)`
  opacity: 0.45;
`;
const SoldOutBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: #999;
  color: #fff;
  font-size: 0.75em;
  font-weight: 700;
  border-radius: 999px;
  padding: 2px 8px;
  z-index: 1;
`;
const NameText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 6px 8px 2px;
  font-size: 0.95em;
`;
const ChineseName = styled.span`
  font-weight: 700;
`;
const EnglishNameText = styled.span`
  font-size: 0.85em;
  color: #888;
`;
const PriceText = styled.div`
  align-self: start;
  margin-left: 10px;
  padding-bottom: 8px;
  font-size: 0.95em;
  font-weight: 700;
  color: #e8590c;
`;

const ShowingFoodPhoto = lazy(() => import("./ShowingFoodPhoto"));

const ShowingFoods = ({ Name, EnglishName, Foods }) => {
  const [isDetailVisible, setIsDetailVisible] = useState(false);
  const [selectedFoodName, setSelectedFoodName] = useState("");
  const [selectedFoodInfo, setSelectedFoodInfo] = useState([]);
  
  const handleFoodSelected = (name, info) => {
    setSelectedFoodName(() => name);
    setSelectedFoodInfo(() => info);
    setIsDetailVisible(() => true);
  } 

  return (
    <>
    <Title id={EnglishName}>
      {Name} {EnglishName}
    </Title>
    <Box>

      {Foods && Foods.map(food => {
        const { selectInfo, selectInfoEnglish, price, available, SelectInfo } = food;

        if(available) {
          return (
            <ShowAvailable key={selectInfo} onClick={() => handleFoodSelected(selectInfo, SelectInfo)}>
              <Suspense fallback={<Loading />}>
                <ShowingFoodPhoto englishName={EnglishName} imageName={selectInfoEnglish} label={selectInfo} />
              </Suspense>
              <NameText>
                <ChineseName>{selectInfo}</ChineseName>
                <EnglishNameText>{selectInfoEnglish}</EnglishNameText>
              </NameText>
              <PriceText>
                RM {price}
              </PriceText>
            </ShowAvailable>
          );
        } else {
          return (
            <ShowUnavailable key={selectInfo}>
              <SoldOutBadge>暂时没货</SoldOutBadge>
              <Suspense fallback={<Loading />}>
                <ShowingFoodPhoto imageName={selectInfoEnglish} label={selectInfo} />
              </Suspense>
              <NameText>
                <ChineseName>{selectInfo}</ChineseName>
                <EnglishNameText>{selectInfoEnglish}</EnglishNameText>
              </NameText>
              <PriceText>
                RM {price}
              </PriceText>
            </ShowUnavailable>
          );
        }
      })}
    </Box>

    {isDetailVisible && 
      <ShowingDetails Title={selectedFoodName} Details={selectedFoodInfo} Visible={setIsDetailVisible} />
    }
    </>
  )
}

export default ShowingFoods;
