import React from "react";
import NavBar from "./NavBar";
import styled from "styled-components";
import { AiFillPhone } from "react-icons/ai";

const Container = styled.div`
  max-height: 100vh;
  overflow: auto;
  max-width: 720px;
  margin: 0 auto;
  background-color: #faf6ef;
  color: #333;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
`;
const Header = styled.h1`
  height: fit-content;
  margin: 0;
  padding: 16px 16px 4px;
  font-size: 1.4em;
  font-weight: 700;
  text-align: center;
  color: #222;
`;
const EnglishName = styled.span`
  display: block;
  font-size: 0.6em;
  font-weight: 400;
  color: #888;
  margin-top: 2px;
`;
const Phone = styled.h2`
  margin: 0;
  padding: 0 16px 12px;
  font-size: 1em;
  font-weight: 600;
  text-align: center;
  color: #e8590c;
`;
const Children = styled.div`
  margin: 0 auto;
  max-width: 100%;
`;
const Footer = styled.div`
  padding: 16px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #888;
  font-size: 0.85em;
`;

export default function Layout({ children }) {
  return (
    <Container>
      <Header>
        白糖海鲜
        <EnglishName>White Sugar Seafood Restaurant</EnglishName>
      </Header>
      <Phone>
        <AiFillPhone /> 010-4639389
      </Phone>

      <NavBar />

      <Children>
        {children}
      </Children>

      <Footer>
        白糖海鲜 White Sugar Seafood Restaurant
      </Footer>
    </Container>
  )
}
