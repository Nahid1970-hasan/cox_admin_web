import styled from "styled-components";
import { forest, lightBg, muted } from "./shopLanding.styles.jsx";

export const PageWrap = styled.div`
  font-family: "DM Sans", system-ui, sans-serif;
  color: #1a1a1a;
  background: #f9f9f9;
  overflow-x: hidden;
`;

export const BreadcrumbBar = styled.div`
  background: ${forest};
  color: rgba(255, 255, 255, 0.95);
  padding: 0.7rem 1.25rem;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  a {
    color: #fff;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const BreadcrumbInner = styled.div`
  max-width: 1240px;
  margin: 0 auto;
`;

export const ShopLayout = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
  display: grid;
  gap: 2rem;
  @media (min-width: 992px) {
    grid-template-columns: 260px 1fr;
    align-items: start;
  }
`;

export const Sidebar = styled.aside`
  background: #fff;
  border-radius: 8px;
  padding: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
`;

export const SideTitle = styled.h3`
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 0 0 0.85rem;
  color: #111;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid ${forest};
`;

export const SideBlock = styled.div`
  margin-bottom: 1.5rem;
  &:last-of-type {
    margin-bottom: 0;
  }
`;

export const SearchRow = styled.div`
  display: flex;
  gap: 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
  input {
    flex: 1;
    border: none;
    padding: 0.6rem 0.75rem;
    font-size: 0.85rem;
    outline: none;
  }
`;

export const SearchBtn = styled.button`
  width: 44px;
  border: none;
  background: #111;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: #333;
  }
`;

export const CatList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const CatRow = styled.li`
  margin-bottom: 0.45rem;
`;

export const CheckLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #444;
  cursor: pointer;
  input {
    accent-color: ${forest};
  }
`;

export const PriceLabels = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  color: ${muted};
  margin-top: 0.5rem;
`;

export const RangeWrap = styled.div`
  padding: 0.25rem 0;
  input[type="range"] {
    width: 100%;
    accent-color: ${forest};
  }
`;

export const FeaturedMini = styled.div`
  display: flex;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
  align-items: center;
  &:last-child {
    margin-bottom: 0;
  }
  img {
    width: 56px;
    height: 56px;
    object-fit: cover;
    border-radius: 6px;
    background: ${lightBg};
  }
  div {
    flex: 1;
    min-width: 0;
  }
  strong {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: #111;
    line-height: 1.3;
  }
  span {
    font-size: 0.8rem;
    font-weight: 700;
    color: #2e7d32;
  }
`;

export const TagCloud = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const TagBtn = styled.button`
  padding: 0.35rem 0.65rem;
  font-size: 0.72rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? "#111" : "#fff")};
  color: ${({ $active }) => ($active ? "#fff" : "#444")};
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, color 0.15s;
  &:hover {
    border-color: #111;
  }
`;

export const ResetBtn = styled.button`
  width: 100%;
  margin-top: 1rem;
  padding: 0.75rem;
  background: #111;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  font-family: inherit;
  &:hover {
    background: #333;
  }
`;

export const MainCol = styled.div``;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  padding: 0.85rem 1rem;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
`;

export const ResultCount = styled.span`
  font-size: 0.85rem;
  color: ${muted};
  margin-right: auto;
`;

export const ToolSelect = styled.select`
  padding: 0.45rem 1.75rem 0.45rem 0.6rem;
  font-size: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: #fff;
  font-family: inherit;
  cursor: pointer;
`;

export const ViewToggle = styled.div`
  display: flex;
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
`;

export const ViewBtn = styled.button`
  width: 40px;
  height: 36px;
  border: none;
  background: ${({ $on }) => ($on ? forest : "#fff")};
  color: ${({ $on }) => ($on ? "#fff" : "#555")};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: ${({ $on }) => ($on ? forest : lightBg)};
  }
`;

export const ProductGrid = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(1, 1fr);
  @media (min-width: 576px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (min-width: 1100px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const ProductGridList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Card = styled.article`
  background: #fff;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s;
  display: ${({ $list }) => ($list ? "flex" : "block")};
  gap: ${({ $list }) => ($list ? "1.25rem" : "0")};
  align-items: ${({ $list }) => ($list ? "center" : "stretch")};
  &:hover {
    box-shadow: 0 8px 24px rgba(13, 61, 46, 0.1);
  }
`;

export const ArchWrap = styled.div`
  position: relative;
  margin-bottom: 0.85rem;
  flex-shrink: 0;
  width: ${({ $list }) => ($list ? "140px" : "100%")};
`;

export const HoverBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: ${forest};
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 0.5rem 0.25rem;
  opacity: 0;
  transform: translateY(100%);
  transition: opacity 0.2s, transform 0.2s;
  z-index: 2;
`;

export const ArchFrame = styled.div`
  position: relative;
  background: #fff;
  border-radius: 50% 50% 12px 12px / 38% 38% 12px 12px;
  overflow: hidden;
  aspect-ratio: ${({ $list }) => ($list ? "3/4" : "3 / 3.6")};
  max-height: ${({ $list }) => ($list ? "180px" : "none")};
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  &:hover ${HoverBar} {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const HoverIcon = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: #fff;
  cursor: pointer;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }
`;

export const PName = styled.h3`
  font-size: 0.88rem;
  font-weight: 600;
  color: #111;
  margin: 0 0 0.35rem;
  line-height: 1.35;
`;

export const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const PriceNow = styled.span`
  font-size: 1rem;
  font-weight: 800;
  color: #2e7d32;
`;

export const PriceWas = styled.span`
  font-size: 0.85rem;
  color: ${muted};
  text-decoration: line-through;
`;

export const CardBody = styled.div`
  flex: 1;
  min-width: 0;
`;
