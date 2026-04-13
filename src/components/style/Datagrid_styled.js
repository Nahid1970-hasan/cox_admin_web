import styled from "styled-components";
import { StyledIconButton } from "./IcontButton_styled";
export const StyledDatagrid = styled.div`
  display: table;
  position: relative;
  table-layout: fixed;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  overflow-x: auto;
  & > div:first-child {
    display: table-header-group;
    height: 30px;
    background: ${({ theme }) => theme.colors.girdHeader};
    font-family: var(--dashboard-font); 
    position: sticky;
    top:0;
    & > div {
      display: table-row;
      user-select: none;
      white-space: normal;
      overflow-wrap: anywhere;
      word-break: break-word;
      & > div {
        color: ${({ theme }) => theme.colors.girdHeaderFont};  
        // display: table-cell;
        // padding: 10px;
      }
    }
  }

  & > div {
    display: table-row-group;
    background: ${({ theme }) => theme.colors.gridBody};
    color: ${({ theme }) => theme.colors.gridBodyFont};
    height: 30px;
    & > div {
      display: table-row;
      &:hover {
        background: ${({ theme }) =>
        theme.colors.girdHeader.concat("15") +
        " radial-gradient(circle,transparent 1%, " +
        theme.colors.girdHeader.concat("25") +
        " 1%) center/15000%"};
      }
      & > div {
        & ${StyledIconButton} {
          padding: 6px;
          &:hover {
            background: ${({ theme }) =>
              theme.colors.girdHeader.concat("55") +
              " radial-gradient(circle,transparent 1%, " +
              theme.colors.girdHeader.concat("65") +
              " 1%) center/15000%"};
          }
          &:active {
            background-color: ${({ theme }) =>
              theme.colors.girdHeader.concat("44")};
            background-size: 100%;
            transition: background 0s;
          }
        }
      }
    }
  }

  /* First column: no left gutter (all grids) */
  & > div:first-child > div > div:first-child {
    padding-left: 0 !important;
  }
  & > div:nth-child(2) > div > div:first-child {
    padding-left: 0 !important;
  }
`;

export const CellItem = styled.div`
  display: ${({ hide }) => (hide ? "none" : "table-cell")} !important;
  padding: 2px 5px 2px 2px !important;
  width:  ${({ width }) => (width ? width+" !important" : "auto")};
  box-sizing: border-box;
  vertical-align: middle;
  border-bottom: 1px solid #999;
  font-size: ${({fontSize, theme }) =>fontSize?theme.fontSize[fontSize]:theme.fontSize.font};
  & > div {
    display: flex;
    min-width: 0;
    justify-content: ${({ alignment }) => {
      return alignment ? alignment: "flex-start";
    }};
    padding: 0 5px!important;
    align-items: left;
    justify-content: left;
    overflow: ${({ overflow }) => {
      return overflow ? overflow: "inherit";
    }};
    flex-direction: ${({ type, $isHeader }) =>
      type == "number" && !$isHeader ? "row-reverse" : "row"};
  }
  & > div > div > div {
    visibility: hidden;
    &.show {
      visibility: visible;
    }
  }

  &:hover {
    & > div > div > div {
      visibility: visible;
    }
  }
`;
