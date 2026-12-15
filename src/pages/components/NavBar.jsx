import React, {useEffect, useRef, useState} from "react";
import styled from 'styled-components';
import Type from "../data/Type.json";

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  height: max-content;
  position: sticky;
  top: 0;
  background-color: #faf6ef;
  z-index: 20;
  padding: 6px 5px;
`;
const TypeLink = styled.a`
  border-radius: 999px;
  font-size: 0.95em;
  font-weight: 600;
  color: #555;
  background-color: #f3ede3;
  text-decoration: none;
  margin: 3px;
  padding: 6px 12px;
  white-space: nowrap;
  flex-shrink: 0;
  &.active {
    background-color: #e8590c;
    color: #fff;
  }
`;
const TypeText = styled.div`
  width: max-content;
  text-align: center;
  line-height: 1.3;
`;

const NavBar = () => {
  const [selectedType, setSelectedType] = useState(0);
  const barRef = useRef(null);
  const [barHeight, setBarHeight] = useState(300);

  // The bar wraps into several rows, so its height changes with the screen
  // width. Measure it and expose it as --nav-height so section titles can
  // scroll clear of the sticky bar, and so the scroll-spy knows where the
  // bar ends.
  useEffect(() => {
    if (typeof window === "undefined" || !barRef.current) {
      return;
    }
    const updateHeight = () => {
      const h = barRef.current.offsetHeight;
      if (h) {
        setBarHeight(h);
        document.documentElement.style.setProperty("--nav-height", `${h}px`);
      }
    };
    updateHeight();
    if (!("ResizeObserver" in window)) {
      return;
    }
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(barRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    const sections = Type
      .map((value) => document.getElementById(value.englishName))
      .filter(Boolean);
    if (sections.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Type.findIndex((value) => value.englishName === entry.target.id);
            if (idx !== -1) {
              setSelectedType(idx);
            }
          }
        });
      },
      { rootMargin: `-${barHeight}px 0px -70% 0px` }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [barHeight]);

  const handleClicked = (type) => {
    setSelectedType(() => type);
  }

  return (
    <Bar ref={barRef}>
      {Type.map(((value, index) => {
        const { name, englishName } = value;
        return (
          <TypeLink
            key={englishName}
            href={`#${englishName}`}
            onClick={() => handleClicked(index)}
            className={selectedType === index ? "active" : ""}
          >
            <TypeText>
              {name}
              <br />
              {englishName}
            </TypeText>
          </TypeLink>
        );
      }))}
    </Bar>
  )
}

export default NavBar;
