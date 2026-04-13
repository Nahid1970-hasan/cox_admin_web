import styled, { keyframes } from "styled-components";

const fadein = keyframes`
  from {
    transform: translateY(-12px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const fadeout = keyframes`
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-12px);
    opacity: 0;
  }
`;

export const StyledToast = styled.div`
  visibility: hidden;
  user-select: none;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  box-sizing: border-box;
  position: fixed;
  top: 16px;
  right: 16px;
  left: auto;
  bottom: auto;
  margin: 0;
  max-width: min(calc(100vw - 32px), 560px);
  width: max-content;
  min-height: 50px;
  height: auto;
  font-family: var(--title-secondary);
  font-size: 14px;
  line-height: 1.4;
  overflow: visible;
  white-space: normal;
  word-break: break-word;
  box-shadow: 0px 8px 16px 0px rgb(0 0 0 / 20%);
  z-index: 2000;

  & > div {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    & > span {
      vertical-align: middle;
    }
    padding: 10px 15px;
  }
  & > :first-child {
    background: ${({ color, theme }) =>
      !color ? theme.colors.primay : theme.colors[color]};
    color: #fff;
    z-index: 1;
  }
  & > :last-child {
    flex: 1;
    min-width: 0;
    align-items: center;
    background: ${({ theme }) => theme.colors.success_bg};
  }

  &.show {
    visibility: visible;
    animation: ${fadein} 0.5s, ${fadeout} 0.5s 4.5s;
  }
`;
