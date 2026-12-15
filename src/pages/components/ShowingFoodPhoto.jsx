import { graphql, useStaticQuery } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import React, { useMemo } from "react";
import styled from "styled-components";

const ImageBox = styled.div`
  margin: 2px 0;
  // width: 100%;
`;
const Placeholder = styled.div`
  background-color: #f3e9d7;
  color: #8a6d3b;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 110px;
  width: 100%;
  font-size: 1.4rem;
  font-weight: 700;
  text-align: center;
  padding: 8px;
`;

const ShowingFoodPhoto = ({ englishName, imageName, label }) => {
  const data = useStaticQuery(graphql`
    query {
      allFile {
        nodes {
          name
          childImageSharp {
            gatsbyImageData(width: 150)
          }
        }
      }
    }
  `);

  const match = useMemo(() => 
    data.allFile.nodes.find(({ name }) => imageName === name)
  , [data, imageName]);

  if (!match) {
    return <Placeholder>{label || imageName}</Placeholder>;
  }

  return (
    <ImageBox>
      <GatsbyImage image={match.childImageSharp.gatsbyImageData} />
    </ImageBox>
  )
}

export default ShowingFoodPhoto;
